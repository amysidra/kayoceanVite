import { useState, useEffect, useId } from 'react'
import Card from '../../components/Card'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.52 0.19 10)'

function useMountProgress(durationMs = 900, delayMs = 0) {
  const [prog, setProg] = useState(0)
  useEffect(() => {
    let raf: number
    const t0 = setTimeout(() => {
      const start = Date.now()
      const tick = () => {
        const t = Math.min(1, (Date.now() - start) / durationMs)
        setProg(t)
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, delayMs)
    return () => { clearTimeout(t0); cancelAnimationFrame(raf) }
  }, [durationMs, delayMs])
  return prog
}

function AnimatedNumber({ value, format = (v: number) => v.toLocaleString(), delay = 0 }: {
  value: number; format?: (v: number) => string; delay?: number
}) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>
    const t0 = setTimeout(() => {
      const start = Date.now()
      const tick = () => {
        const t = Math.min(1, (Date.now() - start) / 900)
        setN(value * (1 - Math.pow(1 - t, 3)))
        if (t >= 1) clearInterval(interval)
      }
      tick(); interval = setInterval(tick, 16)
    }, delay)
    const fallback = setTimeout(() => { setN(value); clearInterval(interval) }, delay + 960)
    return () => { clearTimeout(t0); clearTimeout(fallback); clearInterval(interval) }
  }, [value, delay])
  return <>{format(Number.isInteger(value) ? Math.round(n) : Number(n.toFixed(1)))}</>
}

function Sparkline({ data, color = ACCENT, width = 80, height = 28, delay = 0 }: {
  data: number[]; color?: string; width?: number; height?: number; delay?: number
}) {
  const id = useId()
  const max = Math.max(...data), min = Math.min(...data), range = Math.max(1, max - min)
  const pts = data.map((v, i) => [(width * i) / (data.length - 1), height - ((v - min) / range) * (height - 4) - 2] as [number, number])
  const pathD = pts.reduce((a, [x, y], i) => a + (i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`), '')
  const prog = useMountProgress(800, delay)
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ display: 'block', overflow: 'visible' }}>
      <defs><clipPath id={`s-${id}`}><rect x={0} y={0} width={width * prog} height={height} /></clipPath></defs>
      <g clipPath={`url(#s-${id})`}>
        <path d={pathD} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

function KPICard({ label, value, format, change, changeLabel, spark, sparkColor, delay = 0, accent }: {
  label: string; value: number; format?: (v: number) => string; change: number; changeLabel: string
  spark?: number[]; sparkColor?: string; delay?: number; accent?: string
}) {
  const pos = change >= 0
  const ArrowUp   = <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 10V2M2.5 5.5L6 2l3.5 3.5" /></svg>
  const ArrowDown = <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2v8M2.5 6.5L6 10l3.5-3.5" /></svg>
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 22, position: 'relative', overflow: 'hidden' }}>
      {accent && <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: accent }} />}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8, fontWeight: 500 }}>{label}</div>
          <div style={{ fontFamily: '"Poppins","Geist",ui-monospace,sans-serif', fontSize: 36, fontWeight: 400, color: 'var(--text-1)', letterSpacing: -1, lineHeight: 1 }}>
            <AnimatedNumber value={value} format={format} delay={delay} />
          </div>
        </div>
        {spark && <Sparkline data={spark} color={sparkColor ?? ACCENT} delay={delay} />}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, padding: '2px 6px', borderRadius: 4, background: pos ? 'oklch(0.65 0.15 155 / 0.10)' : 'oklch(0.6 0.18 30 / 0.10)', color: pos ? 'oklch(0.5 0.16 155)' : 'oklch(0.55 0.20 30)', fontWeight: 600, fontFamily: 'ui-monospace,monospace', fontSize: 11 }}>
          {pos ? ArrowUp : ArrowDown}{Math.abs(change)}%
        </span>
        <span style={{ color: 'var(--text-3)' }}>{changeLabel}</span>
      </div>
    </div>
  )
}

function AreaLine({ data, height = 200, stroke = ACCENT, delay = 0 }: {
  data: { label: string; value: number }[]; height?: number; stroke?: string; delay?: number
}) {
  const id = useId()
  const [hover, setHover] = useState<number | null>(null)
  const prog = useMountProgress(900, delay)
  const W = 600, PX = 32, PYT = 16
  const vals = data.map(d => d.value)
  const yMin = Math.min(...vals) * 0.85, yMax = Math.max(...vals) * 1.1, yR = yMax - yMin
  const iH = height - PYT - 24
  const pts = data.map((d, i) => ({ x: PX + (i / (data.length - 1)) * (W - 2 * PX), y: PYT + iH - ((d.value - yMin) / yR) * iH, label: d.label, value: d.value }))
  const line = pts.reduce((a, p, i) => a + (i === 0 ? `M ${p.x} ${p.y}` : ` L ${p.x} ${p.y}`), '')
  const area = `${line} L ${pts[pts.length - 1].x} ${PYT + iH} L ${pts[0].x} ${PYT + iH} Z`
  return (
    <svg viewBox={`0 0 ${W} ${height}`} width="100%" height={height} onMouseLeave={() => setHover(null)}
      onMouseMove={e => { const rect = (e.currentTarget as SVGSVGElement).getBoundingClientRect(); const mx = ((e.clientX - rect.left) / rect.width) * W; let best = 0; pts.forEach((p, i) => { if (Math.abs(p.x - mx) < Math.abs(pts[best].x - mx)) best = i }); setHover(best) }}>
      <defs>
        <linearGradient id={`g-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.20" /><stop offset="100%" stopColor={stroke} stopOpacity="0.0" />
        </linearGradient>
        <clipPath id={`c-${id}`}><rect x={0} y={0} width={W * prog} height={height} /></clipPath>
      </defs>
      {[0, 0.5, 1].map((t, i) => { const v = yMin + t * yR, y = PYT + iH - ((v - yMin) / yR) * iH; return (<g key={i}><line x1={PX} x2={W - PX} y1={y} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray={i === 0 ? '0' : '2 4'} /><text x={W - PX} y={y - 4} fill="var(--text-3)" fontSize="10" textAnchor="end" fontFamily="ui-monospace,monospace">{Math.round(v)}</text></g>) })}
      {pts.map((p, i) => <text key={i} x={p.x} y={height - 8} fill="var(--text-3)" fontSize="10" textAnchor="middle">{p.label}</text>)}
      <g clipPath={`url(#c-${id})`}>
        <path d={area} fill={`url(#g-${id})`} />
        <path d={line} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={3 * Math.max(0, Math.min(1, prog * pts.length - i))} fill="var(--surface)" stroke={stroke} strokeWidth="1.5" />)}
      {hover != null && prog > 0.95 && (
        <g>
          <line x1={pts[hover].x} x2={pts[hover].x} y1={PYT} y2={PYT + iH} stroke={stroke} strokeWidth="1" strokeDasharray="2 3" opacity="0.5" />
          <circle cx={pts[hover].x} cy={pts[hover].y} r="5" fill={stroke} />
          <circle cx={pts[hover].x} cy={pts[hover].y} r="3" fill="var(--surface)" />
          <g transform={`translate(${Math.min(W - 90, Math.max(8, pts[hover].x - 45))},${Math.max(8, pts[hover].y - 38)})`}>
            <rect width="90" height="32" rx="4" fill="var(--text-1)" />
            <text x="8" y="13" fill="var(--bg)" fontSize="10" opacity="0.65">{pts[hover].label}</text>
            <text x="8" y="26" fill="var(--bg)" fontSize="12" fontWeight="600">{pts[hover].value}</text>
          </g>
        </g>
      )}
    </svg>
  )
}

function DonutChart({ data, delay = 0 }: { data: { label: string; value: number; color: string }[]; delay?: number }) {
  const prog = useMountProgress(900, delay)
  const total = data.reduce((s, d) => s + d.value, 0)
  let cumAngle = -Math.PI / 2
  const R = 58, r = 34, cx = 78, cy = 78
  const slices = data.map(d => {
    const frac = total > 0 ? (d.value / total) * prog : 0
    const startAngle = cumAngle, endAngle = cumAngle + frac * 2 * Math.PI
    cumAngle = endAngle
    const x1 = cx + R * Math.cos(startAngle), y1 = cy + R * Math.sin(startAngle)
    const x2 = cx + R * Math.cos(endAngle),   y2 = cy + R * Math.sin(endAngle)
    const ix1 = cx + r * Math.cos(startAngle), iy1 = cy + r * Math.sin(startAngle)
    const ix2 = cx + r * Math.cos(endAngle),   iy2 = cy + r * Math.sin(endAngle)
    const large = frac * 2 * Math.PI > Math.PI ? 1 : 0
    return { ...d, path: `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} L ${ix2} ${iy2} A ${r} ${r} 0 ${large} 0 ${ix1} ${iy1} Z` }
  })
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <svg width="156" height="156" viewBox="0 0 156 156" style={{ flexShrink: 0 }}>
        {slices.map((s, i) => <path key={i} d={s.path} fill={s.color} stroke="var(--surface)" strokeWidth="2" />)}
        <text x={cx} y={cy - 6} textAnchor="middle" fontSize="22" fontWeight="600" fill="var(--text-1)" fontFamily="'Poppins',sans-serif">{total}</text>
        <text x={cx} y={cy + 12} textAnchor="middle" fontSize="10" fill="var(--text-3)">total</text>
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, background: d.color, flexShrink: 0 }} />
            <span style={{ fontSize: 12.5, color: 'var(--text-2)', flex: 1 }}>{d.label}</span>
            <span style={{ fontSize: 12, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace', fontWeight: 600 }}>{d.value}</span>
            <span style={{ fontSize: 11, color: 'var(--text-3)', minWidth: 30, textAlign: 'right' }}>{total > 0 ? Math.round(d.value / total * 100) : 0}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function BarChart({ data, delay = 0, valueFormat = (v: number) => String(v), stroke = ACCENT }: {
  data: { label: string; value: number; sub?: string }[]; delay?: number; valueFormat?: (v: number) => string; stroke?: string
}) {
  const max = Math.max(...data.map(d => d.value))
  const prog = useMountProgress(900, delay)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {data.map((d, i) => {
        const w = (d.value / max) * 100 * Math.min(1, Math.max(0, prog * data.length - i))
        return (
          <div key={d.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: 'var(--text-1)', fontWeight: 500 }}>{d.label}</span>
              <span style={{ fontSize: 13, color: 'var(--text-2)', fontFamily: 'ui-monospace,monospace', fontWeight: 500 }}>{valueFormat(d.value)}{d.sub && <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text-3)' }}>{d.sub}</span>}</span>
            </div>
            <div style={{ height: 8, background: 'var(--bg-2)', borderRadius: 4, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${w}%`, background: stroke, borderRadius: 4, transition: 'width 0.3s ease-out' }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

const JOB_TREND   = [{label:'Nov',value:18},{label:'Des',value:22},{label:'Jan',value:19},{label:'Feb',value:25},{label:'Mar',value:28},{label:'Apr',value:24}]
const DOC_TREND   = [{label:'Nov',value:142},{label:'Des',value:158},{label:'Jan',value:149},{label:'Feb',value:171},{label:'Mar',value:188},{label:'Apr',value:186}]
const JOB_STATUS  = [
  { label:'In Progress', value:8,  color:'oklch(0.52 0.19 10)' },
  { label:'Selesai',     value:12, color:'oklch(0.5 0.16 145)' },
  { label:'Hold',        value:3,  color:'oklch(0.52 0.19 50)' },
  { label:'Cancel',      value:1,  color:'oklch(0.55 0.15 250)' },
]
const KOMPLAIN_STATUS = [
  { label:'Open',        value: 3, sub: '12%' },
  { label:'On Progress', value: 8, sub: '32%' },
  { label:'Selesai',     value:14, sub: '56%' },
]
const RECENT_SO = [
  { so:'SO-2024-047', customer:'PT Samudera Berkat',  rute:'Surabaya → Singapore', incoterm:'FOB', status:'Dokumen Proses', date:'30 Apr' },
  { so:'SO-2024-046', customer:'CV Nusantara Trans',  rute:'Jakarta → Bandung',    incoterm:'DDP', status:'Invoice Dikirim', date:'30 Apr' },
  { so:'SO-2024-045', customer:'PT Maju Bersama',     rute:'Semarang → Batam',     incoterm:'CIF', status:'Selesai',         date:'29 Apr' },
  { so:'SO-2024-044', customer:'PT Lautan Mas',       rute:'Balikpapan → Surabaya',incoterm:'FOB', status:'In Progress',     date:'29 Apr' },
  { so:'SO-2024-043', customer:'CV Tirta Jaya',       rute:'Medan → Pekanbaru',    incoterm:'EXW', status:'Selesai',         date:'28 Apr' },
]
const STATUS_COLOR: Record<string, string> = {
  'Dokumen Proses': 'oklch(0.52 0.19 50)',
  'Invoice Dikirim':'oklch(0.52 0.15 220)',
  'Selesai':        'oklch(0.5 0.16 145)',
  'In Progress':    'oklch(0.52 0.19 10)',
  'Hold':           'oklch(0.55 0.15 250)',
}

export default function Dashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <KPICard label="Active Jobs"       value={24}  change={8}   changeLabel="bulan ini"    spark={[18,22,19,25,28,24]} sparkColor={ACCENT}                          delay={0}   accent={ACCENT} />
        <KPICard label="Dokumen Selesai"   value={186} change={22}  changeLabel="bulan ini"    spark={[142,158,149,171,188,186]} sparkColor="oklch(0.5 0.16 145)"       delay={120} accent="oklch(0.5 0.16 145)" />
        <KPICard label="Komplain Open"     value={3}   change={-40} changeLabel="vs bulan lalu" spark={[8,6,5,7,5,3]}     sparkColor="oklch(0.52 0.19 50)"              delay={240} accent="oklch(0.52 0.19 50)" />
        <KPICard label="KPI Pemenuhan"     value={91}  change={3}   changeLabel="vs target 90%" spark={[84,87,85,89,90,91]} sparkColor="oklch(0.52 0.15 220)" format={v => `${v}%`} delay={360} accent="oklch(0.52 0.15 220)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12,1fr)', gap: 16 }}>
        <Card title="Tren Job per Bulan" subtitle="Total pekerjaan yang ditangani CSO" action={<Tag color={ACCENT}>↑ 8% MoM</Tag>} style={{ gridColumn: 'span 8' }}>
          <AreaLine data={JOB_TREND} height={220} stroke={ACCENT} delay={400} />
        </Card>
        <Card title="Status Job" subtitle="Distribusi pekerjaan bulan ini" style={{ gridColumn: 'span 4' }}>
          <DonutChart data={JOB_STATUS} delay={500} />
        </Card>

        <Card title="Dokumen Diselesaikan" subtitle="Tren dokumen per bulan" action={<Tag color="oklch(0.5 0.16 145)">↑ 22% MoM</Tag>} style={{ gridColumn: 'span 7' }}>
          <AreaLine data={DOC_TREND} height={200} stroke="oklch(0.5 0.16 145)" delay={450} />
        </Card>
        <Card title="Status Komplain" subtitle="Penanganan komplain bulan ini" style={{ gridColumn: 'span 5' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingTop: 4 }}>
            {KOMPLAIN_STATUS.map((k, i) => {
              const colors = [ACCENT, 'oklch(0.52 0.19 50)', 'oklch(0.5 0.16 145)']
              return (
                <div key={k.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: 'var(--text-1)', fontWeight: 500 }}>{k.label}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace' }}>{k.value} <span style={{ fontSize: 11 }}>({k.sub})</span></span>
                  </div>
                  <div style={{ height: 8, background: 'var(--bg-2)', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: k.sub, background: colors[i], borderRadius: 4 }} />
                  </div>
                </div>
              )
            })}
            <div style={{ marginTop: 8, padding: '12px 14px', borderRadius: 8, background: 'var(--bg-2)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 4 }}>Tertangani bulan ini</div>
              <div style={{ fontFamily: '"Poppins",sans-serif', fontSize: 28, fontWeight: 400, color: 'oklch(0.5 0.16 145)' }}>22 <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-3)' }}>/ 25</span></div>
            </div>
          </div>
        </Card>

        <Card title="SO Terbaru" subtitle="5 sales order terakhir masuk ke CSO" style={{ gridColumn: 'span 12' }}>
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 1fr 80px 140px 70px', gap: '8px 16px', padding: '0 0 8px', borderBottom: '1px solid var(--border)', marginBottom: 4 }}>
              {['No SO','Customer','Rute','Incoterm','Status','Tanggal'].map(h => (
                <span key={h} style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.8 }}>{h}</span>
              ))}
            </div>
            {RECENT_SO.map((row, i) => (
              <div key={row.so} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 1fr 80px 140px 70px', gap: '8px 16px', padding: '10px 0', borderBottom: i < 4 ? '1px solid var(--border)' : 'none', alignItems: 'center' }}>
                <span style={{ fontSize: 12, fontFamily: 'ui-monospace,monospace', color: ACCENT, fontWeight: 600 }}>{row.so}</span>
                <span style={{ fontSize: 13, color: 'var(--text-1)', fontWeight: 500 }}>{row.customer}</span>
                <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{row.rute}</span>
                <span style={{ fontSize: 12, color: 'var(--text-2)', fontFamily: 'ui-monospace,monospace' }}>{row.incoterm}</span>
                <Tag color={STATUS_COLOR[row.status] ?? 'oklch(0.55 0.15 250)'}>{row.status}</Tag>
                <span style={{ fontSize: 11.5, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace' }}>{row.date}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
