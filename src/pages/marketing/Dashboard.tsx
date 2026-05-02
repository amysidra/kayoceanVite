import { useState, useEffect, useId } from 'react'
import Card from '../../components/Card'
import Tag from '../../components/Tag'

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

function AnimatedNumber({ value, format = (v: number) => v.toLocaleString(), delay = 0, durationMs = 900 }: {
  value: number; format?: (v: number) => string; delay?: number; durationMs?: number
}) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>
    const t0 = setTimeout(() => {
      const start = Date.now()
      const tick = () => {
        const t = Math.min(1, Math.max(0, (Date.now() - start) / durationMs))
        setN(value * (1 - Math.pow(1 - t, 3)))
        if (t >= 1) clearInterval(interval)
      }
      tick(); interval = setInterval(tick, 16)
    }, delay)
    const fallback = setTimeout(() => { setN(value); clearInterval(interval) }, delay + durationMs + 50)
    return () => { clearTimeout(t0); clearTimeout(fallback); clearInterval(interval) }
  }, [value, delay, durationMs])
  return <>{format(Number.isInteger(value) ? Math.round(n) : Number(n.toFixed(1)))}</>
}

function Sparkline({ data, color = 'var(--accent)', width = 80, height = 28, delay = 0 }: {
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
        {spark && <Sparkline data={spark} color={sparkColor ?? 'var(--accent)'} delay={delay} />}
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

function AreaLine({ data, height = 200, stroke = 'oklch(0.52 0.19 50)', delay = 0 }: {
  data: { label: string; value: number }[]; height?: number; stroke?: string; delay?: number
}) {
  const id = useId()
  const [hover, setHover] = useState<number | null>(null)
  const prog = useMountProgress(900, delay)
  const W = 600, PX = 32, PYT = 16
  const vals = data.map(d => d.value)
  const yMin = Math.min(...vals) * 0.85, yMax = Math.max(...vals) * 1.1, yR = yMax - yMin
  const iH = height - PYT - 24
  const pts = data.map((d, i) => ({
    x: PX + (i / (data.length - 1)) * (W - 2 * PX),
    y: PYT + iH - ((d.value - yMin) / yR) * iH,
    label: d.label, value: d.value
  }))
  const line = pts.reduce((a, p, i) => a + (i === 0 ? `M ${p.x} ${p.y}` : ` L ${p.x} ${p.y}`), '')
  const area = `${line} L ${pts[pts.length - 1].x} ${PYT + iH} L ${pts[0].x} ${PYT + iH} Z`
  return (
    <svg viewBox={`0 0 ${W} ${height}`} width="100%" height={height}
      onMouseLeave={() => setHover(null)}
      onMouseMove={e => {
        const rect = (e.currentTarget as SVGSVGElement).getBoundingClientRect()
        const mx = ((e.clientX - rect.left) / rect.width) * W
        let best = 0
        pts.forEach((p, i) => { if (Math.abs(p.x - mx) < Math.abs(pts[best].x - mx)) best = i })
        setHover(best)
      }}>
      <defs>
        <linearGradient id={`g-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.20" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0.0" />
        </linearGradient>
        <clipPath id={`c-${id}`}><rect x={0} y={0} width={W * prog} height={height} /></clipPath>
      </defs>
      {[0, 0.5, 1].map((t, i) => {
        const v = yMin + t * yR, y = PYT + iH - ((v - yMin) / yR) * iH
        return (
          <g key={i}>
            <line x1={PX} x2={W - PX} y1={y} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray={i === 0 ? '0' : '2 4'} />
            <text x={W - PX} y={y - 4} fill="var(--text-3)" fontSize="10" textAnchor="end" fontFamily="ui-monospace,monospace">{Math.round(v)}</text>
          </g>
        )
      })}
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
          <g transform={`translate(${Math.min(W - 80, Math.max(8, pts[hover].x - 40))},${Math.max(8, pts[hover].y - 38)})`}>
            <rect width="80" height="32" rx="4" fill="var(--text-1)" />
            <text x="8" y="13" fill="var(--bg)" fontSize="10" opacity="0.65">{pts[hover].label}</text>
            <text x="8" y="26" fill="var(--bg)" fontSize="12" fontWeight="600">{pts[hover].value}</text>
          </g>
        </g>
      )}
    </svg>
  )
}

function DonutChart({ data, delay = 0 }: { data: { label: string; value: number }[]; delay?: number }) {
  const prog = useMountProgress(900, delay)
  const total = data.reduce((s, d) => s + d.value, 0)
  const colorMap: Record<string, string> = {
    'DEAL':     'oklch(0.5 0.16 145)',
    'PROGRESS': 'oklch(0.52 0.19 50)',
    'NOT DEAL': 'oklch(0.55 0.18 25)',
    'CANCEL':   'oklch(0.55 0.15 250)',
  }
  let cumAngle = -Math.PI / 2
  const R = 58, r = 34, cx = 78, cy = 78
  const slices = data.map(d => {
    const frac = total > 0 ? (d.value / total) * prog : 0
    const startAngle = cumAngle
    const endAngle = cumAngle + frac * 2 * Math.PI
    cumAngle = endAngle
    const x1 = cx + R * Math.cos(startAngle), y1 = cy + R * Math.sin(startAngle)
    const x2 = cx + R * Math.cos(endAngle),   y2 = cy + R * Math.sin(endAngle)
    const ix1 = cx + r * Math.cos(startAngle), iy1 = cy + r * Math.sin(startAngle)
    const ix2 = cx + r * Math.cos(endAngle),   iy2 = cy + r * Math.sin(endAngle)
    const large = frac * 2 * Math.PI > Math.PI ? 1 : 0
    const path = `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} L ${ix2} ${iy2} A ${r} ${r} 0 ${large} 0 ${ix1} ${iy1} Z`
    return { ...d, path, color: colorMap[d.label] ?? 'oklch(0.52 0.19 50)' }
  })
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <svg width="156" height="156" viewBox="0 0 156 156" style={{ flexShrink: 0 }}>
        {slices.map((s, i) => <path key={i} d={s.path} fill={s.color} stroke="var(--surface)" strokeWidth="2" />)}
        <text x={cx} y={cy - 6} textAnchor="middle" fontSize="22" fontWeight="600" fill="var(--text-1)" fontFamily="'Poppins',ui-monospace,sans-serif">{total}</text>
        <text x={cx} y={cy + 12} textAnchor="middle" fontSize="10" fill="var(--text-3)">total</text>
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, background: colorMap[d.label] ?? 'oklch(0.52 0.19 50)', flexShrink: 0 }} />
            <span style={{ fontSize: 12.5, color: 'var(--text-2)', flex: 1 }}>{d.label}</span>
            <span style={{ fontSize: 12, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace', fontWeight: 600 }}>{d.value}</span>
            <span style={{ fontSize: 11, color: 'var(--text-3)', minWidth: 30, textAlign: 'right' }}>
              {total > 0 ? Math.round(d.value / total * 100) : 0}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Funnel({ stages, delay = 0 }: { stages: { label: string; value: number }[]; delay?: number }) {
  const max = stages[0]?.value || 1
  const prog = useMountProgress(900, delay)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {stages.map((s, i) => {
        const w = (5 + 95 * (s.value / max)) * Math.min(1, Math.max(0, prog * stages.length - i))
        const conv = i === 0 ? null : Math.round((s.value / stages[0].value) * 100)
        return (
          <div key={s.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
              <span style={{ fontSize: 12.5, color: 'var(--text-2)' }}>{s.label}</span>
              <span style={{ fontSize: 12, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace' }}>
                {s.value}{conv != null && <span style={{ marginLeft: 8 }}>{conv}%</span>}
              </span>
            </div>
            <div style={{ height: 26, width: `${w}%`, background: 'linear-gradient(90deg,oklch(0.52 0.19 50) 0%,oklch(0.62 0.17 65) 100%)', opacity: 1 - i * 0.13, borderRadius: 4, transition: 'width 0.25s ease-out' }} />
          </div>
        )
      })}
    </div>
  )
}

function BarChart({ data, delay = 0, valueFormat = (v: number) => String(v) }: {
  data: { label: string; value: number; sub?: string }[]; delay?: number; valueFormat?: (v: number) => string
}) {
  const max = Math.max(...data.map(d => d.value))
  const prog = useMountProgress(900, delay)
  const COLS = ['oklch(0.52 0.19 50)', 'oklch(0.58 0.17 60)', 'oklch(0.62 0.15 75)', 'oklch(0.66 0.13 85)']
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {data.map((d, i) => {
        const w = (d.value / max) * 100 * Math.min(1, Math.max(0, prog * data.length - i))
        return (
          <div key={d.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: 'var(--text-1)', fontWeight: 500 }}>{d.label}</span>
              <span style={{ fontSize: 13, color: 'var(--text-2)', fontFamily: 'ui-monospace,monospace', fontWeight: 500 }}>
                {valueFormat(d.value)}
                {d.sub && <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text-3)' }}>{d.sub}</span>}
              </span>
            </div>
            <div style={{ height: 8, background: 'var(--bg-2)', borderRadius: 4, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${w}%`, background: COLS[i % COLS.length], borderRadius: 4, transition: 'width 0.3s ease-out' }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

const DEAL_TREND  = [{label:'Nov',value:8},{label:'Des',value:11},{label:'Jan',value:9},{label:'Feb',value:14},{label:'Mar',value:17},{label:'Apr',value:15}]
const FU_TREND    = [{label:'Nov',value:42},{label:'Des',value:48},{label:'Jan',value:55},{label:'Feb',value:61},{label:'Mar',value:68},{label:'Apr',value:74}]
const CONV_FUNNEL = [{label:'Inquiry Masuk',value:74},{label:'Follow Up Dilakukan',value:58},{label:'Visit / Meeting',value:31},{label:'Penawaran Dikirim',value:22},{label:'Deal Closed',value:15}]
const DEAL_STATUS = [{label:'DEAL',value:15},{label:'PROGRESS',value:22},{label:'NOT DEAL',value:8},{label:'CANCEL',value:5}]
const TOP_MKT     = [{label:'Andini Putri',value:7,sub:'47%'},{label:'Bagus Pradana',value:4,sub:'27%'},{label:'Citra Hastuti',value:3,sub:'20%'},{label:'Dimas Setiawan',value:1,sub:'7%'}]

const RECENT_INQ = [
  {id:'INQ-047',marketing:'Andini',customer:'PT Samudera Berkat', incoterm:'FOB',pol:'Surabaya',  pod:'Singapore', qty:'3 x 20ft',fu:1,status:'PROGRESS',date:'30 Apr'},
  {id:'INQ-046',marketing:'Bagus', customer:'CV Nusantara Trans', incoterm:'DDP',pol:'Jakarta',   pod:'Bandung',   qty:'2 truk',  fu:2,status:'PROGRESS',date:'30 Apr'},
  {id:'INQ-045',marketing:'Andini',customer:'PT Maju Bersama',    incoterm:'CIF',pol:'Semarang',  pod:'Batam',     qty:'1 x 40ft',fu:3,status:'DEAL',    date:'29 Apr'},
  {id:'INQ-044',marketing:'Dimas', customer:'PT Lautan Mas',      incoterm:'FOB',pol:'Balikpapan',pod:'Surabaya',  qty:'18 ton',  fu:2,status:'DEAL',    date:'29 Apr'},
  {id:'INQ-043',marketing:'Bagus', customer:'CV Tirta Jaya',      incoterm:'EXW',pol:'Medan',     pod:'Pekanbaru', qty:'1 truk',  fu:3,status:'NOT DEAL',date:'28 Apr'},
]

const STATUS_COLOR: Record<string, string> = {
  'DEAL':     'oklch(0.5 0.16 145)',
  'PROGRESS': 'oklch(0.52 0.19 50)',
  'NOT DEAL': 'oklch(0.55 0.18 25)',
  'CANCEL':   'oklch(0.55 0.15 250)',
}

export default function Dashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <KPICard label="Total Inquiry" value={74} change={18} changeLabel="bulan ini" spark={[42,48,55,61,68,74]} sparkColor="oklch(0.52 0.19 50)" delay={0}   accent="oklch(0.52 0.19 50)" />
        <KPICard label="Follow Up Done" value={58} change={12} changeLabel="bulan ini" spark={[28,32,38,44,51,58]} sparkColor="oklch(0.58 0.17 60)" delay={120} accent="oklch(0.58 0.17 60)" />
        <KPICard label="Visit / Meeting" value={31} change={7}  changeLabel="bulan ini" spark={[16,18,22,25,28,31]} sparkColor="oklch(0.62 0.15 75)" delay={240} accent="oklch(0.62 0.15 75)" />
        <KPICard label="Deal Closed"    value={15} change={25} changeLabel="vs bulan lalu" spark={[8,11,9,14,17,15]} sparkColor="oklch(0.5 0.16 145)" delay={360} accent="oklch(0.5 0.16 145)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12,1fr)', gap: 16 }}>
        <Card title="Tren Deal Closed per Bulan" subtitle="Konversi inquiry menjadi deal"
          action={<Tag color="oklch(0.5 0.16 145)">↑ 25% MoM</Tag>}
          style={{ gridColumn: 'span 8' }}>
          <AreaLine data={DEAL_TREND} height={220} stroke="oklch(0.5 0.16 145)" delay={400} />
        </Card>

        <Card title="Status Deal" subtitle="Distribusi hasil follow up" style={{ gridColumn: 'span 4' }}>
          <DonutChart data={DEAL_STATUS} delay={500} />
        </Card>

        <Card title="Funnel Konversi Marketing" subtitle="Dari inquiry hingga deal closed" style={{ gridColumn: 'span 5' }}>
          <Funnel stages={CONV_FUNNEL} delay={450} />
        </Card>

        <Card title="Tren Follow Up per Bulan" subtitle="Aktivitas FU kumulatif"
          action={<Tag color="oklch(0.52 0.19 50)">↑ 9% MoM</Tag>}
          style={{ gridColumn: 'span 7' }}>
          <AreaLine data={FU_TREND} height={200} delay={500} />
        </Card>

        <Card title="Top Marketing by Deal" subtitle="Performa tim bulan ini" style={{ gridColumn: 'span 4' }}>
          <BarChart data={TOP_MKT} delay={550} valueFormat={v => v + ' deal'} />
        </Card>

        <Card title="Inquiry Terbaru" subtitle="5 inquiry terakhir" style={{ gridColumn: 'span 8' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {RECENT_INQ.map((inq, i) => (
              <div key={inq.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '9px 0', borderBottom: i < 4 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-1)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{inq.customer}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{inq.incoterm} · {inq.pol} → {inq.pod} · {inq.qty}</div>
                </div>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <span style={{ fontSize: 11, color: 'var(--text-3)' }}>FU {inq.fu}x</span>
                  <Tag color={STATUS_COLOR[inq.status] ?? 'oklch(0.55 0.15 250)'}>{inq.status}</Tag>
                </div>
                <span style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace', flexShrink: 0 }}>{inq.date}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
