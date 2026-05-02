import { useId, useMemo, useState, useEffect } from 'react'
import Card from '../../components/Card'
import Tag from '../../components/Tag'
import { CUSTOMERS, INQUIRIES, CUSTOMER_STATUS_COLOR } from '../../data/mock'

// ── Animation hook ────────────────────────────────────────────────────────────
function useMountProgress(durationMs = 900, delay = 0) {
  const [p, setP] = useState(0)
  useEffect(() => {
    let interval: number, fallback: number
    const start = Date.now()
    const t0 = setTimeout(() => {
      const tick = () => {
        const elapsed = Date.now() - start - delay
        const t = Math.min(1, Math.max(0, elapsed / durationMs))
        setP(1 - Math.pow(1 - t, 3))
        if (t >= 1) clearInterval(interval)
      }
      tick(); interval = setInterval(tick, 16)
    }, delay)
    fallback = setTimeout(() => { setP(1); clearInterval(interval) }, delay + durationMs + 50)
    return () => { clearTimeout(t0); clearTimeout(fallback); clearInterval(interval) }
  }, [durationMs, delay])
  return p
}

// ── Sparkline ─────────────────────────────────────────────────────────────────
function Sparkline({ data, color = 'var(--accent)', width = 80, height = 28, delay = 0 }: { data: number[]; color?: string; width?: number; height?: number; delay?: number }) {
  const id = useId()
  const max = Math.max(...data), min = Math.min(...data), range = Math.max(1, max - min)
  const pts = data.map((v, i) => [(width * i) / (data.length - 1), height - ((v - min) / range) * (height - 4) - 2])
  const pathD = pts.reduce((a, [x, y], i) => a + (i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`), '')
  const prog = useMountProgress(800, delay)
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ display: 'block', overflow: 'visible' }}>
      <defs><clipPath id={`s-${id}`}><rect x={0} y={0} width={width * prog} height={height} /></clipPath></defs>
      <g clipPath={`url(#s-${id})`}><path d={pathD} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></g>
    </svg>
  )
}

// ── AnimatedNumber ────────────────────────────────────────────────────────────
function AnimatedNumber({ value, format = (v: number) => v.toLocaleString(), delay = 0 }: { value: number; format?: (v: number) => string; delay?: number }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let interval: number, fallback: number
    const start = Date.now()
    const t0 = setTimeout(() => {
      const tick = () => {
        const t = Math.min(1, Math.max(0, (Date.now() - start - delay) / 900))
        setN(value * (1 - Math.pow(1 - t, 3)))
        if (t >= 1) clearInterval(interval)
      }
      tick(); interval = setInterval(tick, 16)
    }, delay)
    fallback = setTimeout(() => { setN(value); clearInterval(interval) }, delay + 950)
    return () => { clearTimeout(t0); clearTimeout(fallback); clearInterval(interval) }
  }, [value, delay])
  return <>{format(Number.isInteger(value) ? Math.round(n) : Number(n.toFixed(1)))}</>
}

// ── KPICard ───────────────────────────────────────────────────────────────────
function KPICard({ label, value, format, change, changeLabel, spark, sparkColor, delay = 0, accent }: {
  label: string; value: number; format?: (v: number) => string; change: number; changeLabel: string
  spark: number[]; sparkColor?: string; delay?: number; accent?: string
}) {
  const pos = change >= 0
  const Arrow = pos
    ? <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 10V2M2.5 5.5L6 2l3.5 3.5" /></svg>
    : <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2v8M2.5 6.5L6 10l3.5-3.5" /></svg>
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 22, position: 'relative', overflow: 'hidden' }}>
      {accent && <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: accent }} />}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8, fontWeight: 500 }}>{label}</div>
          <div style={{ fontFamily: '"Poppins","Geist",sans-serif', fontSize: 36, fontWeight: 400, color: 'var(--text-1)', letterSpacing: -1, lineHeight: 1 }}>
            <AnimatedNumber value={value} format={format} delay={delay} />
          </div>
        </div>
        <Sparkline data={spark} color={sparkColor ?? 'var(--accent)'} delay={delay} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, padding: '2px 6px', borderRadius: 4, background: pos ? 'oklch(0.65 0.15 155 / 0.10)' : 'oklch(0.6 0.18 30 / 0.10)', color: pos ? 'oklch(0.5 0.16 155)' : 'oklch(0.55 0.20 30)', fontWeight: 600, fontFamily: 'ui-monospace,monospace', fontSize: 11 }}>
          {Arrow}{Math.abs(change)}%
        </span>
        <span style={{ color: 'var(--text-3)' }}>{changeLabel}</span>
      </div>
    </div>
  )
}

// ── AreaLine ──────────────────────────────────────────────────────────────────
function AreaLine({ data, height = 200, stroke = 'var(--accent)', delay = 0 }: { data: { label: string; value: number }[]; height?: number; stroke?: string; delay?: number }) {
  const id = useId()
  const W = 600, PX = 8, PYT = 16, PYB = 28
  const iW = W - PX * 2, iH = height - PYT - PYB
  const vals = data.map(d => d.value)
  const max = Math.max(...vals), min = Math.min(...vals)
  const range = Math.max(1, max - min), pad = range * 0.15
  const yMax = max + pad, yMin = Math.max(0, min - pad), yR = Math.max(1, yMax - yMin)
  const pts = data.map((d, i) => ({ x: PX + (iW * i) / (data.length - 1), y: PYT + iH - ((d.value - yMin) / yR) * iH, ...d }))
  const line = useMemo(() => {
    if (pts.length < 2) return ''
    let d = `M ${pts[0].x} ${pts[0].y}`
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i - 1], c = pts[i], cx = (p.x + c.x) / 2
      d += ` C ${cx} ${p.y}, ${cx} ${c.y}, ${c.x} ${c.y}`
    }
    return d
  }, [JSON.stringify(pts)])
  const area = `${line} L ${pts[pts.length - 1].x} ${PYT + iH} L ${pts[0].x} ${PYT + iH} Z`
  const prog = useMountProgress(1100, delay)
  const [hover, setHover] = useState<number | null>(null)
  return (
    <svg viewBox={`0 0 ${W} ${height}`} width="100%" height={height} style={{ display: 'block', overflow: 'visible' }}
      onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); const x = ((e.clientX - r.left) / r.width) * W; let ni = 0, b = Infinity; pts.forEach((p, i) => { const d = Math.abs(p.x - x); if (d < b) { b = d; ni = i } }); setHover(ni) }}
      onMouseLeave={() => setHover(null)}>
      <defs>
        <linearGradient id={`g-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.20" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0.0" />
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
      {hover != null && prog > 0.95 && <g>
        <line x1={pts[hover].x} x2={pts[hover].x} y1={PYT} y2={PYT + iH} stroke={stroke} strokeWidth="1" strokeDasharray="2 3" opacity="0.5" />
        <circle cx={pts[hover].x} cy={pts[hover].y} r="5" fill={stroke} />
        <circle cx={pts[hover].x} cy={pts[hover].y} r="3" fill="var(--surface)" />
        <g transform={`translate(${Math.min(W - 80, Math.max(8, pts[hover].x - 40))},${Math.max(8, pts[hover].y - 38)})`}>
          <rect width="80" height="32" rx="4" fill="var(--text-1)" />
          <text x="8" y="13" fill="var(--bg)" fontSize="10" opacity="0.65">{pts[hover].label}</text>
          <text x="8" y="26" fill="var(--bg)" fontSize="12" fontWeight="600">{pts[hover].value}</text>
        </g>
      </g>}
    </svg>
  )
}

// ── Funnel ────────────────────────────────────────────────────────────────────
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
              <span style={{ fontSize: 12, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace' }}>{s.value}{conv != null && <span style={{ marginLeft: 8 }}>{conv}%</span>}</span>
            </div>
            <div style={{ height: 28, width: `${w}%`, background: 'linear-gradient(90deg,var(--accent) 0%,oklch(0.55 0.18 270) 100%)', opacity: 1 - i * 0.14, borderRadius: 4, transition: 'width 0.25s ease-out' }} />
          </div>
        )
      })}
    </div>
  )
}

// ── BarChart ──────────────────────────────────────────────────────────────────
function BarChart({ data, delay = 0, valueFormat = (v: number) => String(v) }: { data: { label: string; value: number; sub?: string }[]; delay?: number; valueFormat?: (v: number) => string }) {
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
              <span style={{ fontSize: 13, color: 'var(--text-2)', fontFamily: 'ui-monospace,monospace', fontWeight: 500 }}>
                {valueFormat(d.value)}
                {d.sub && <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text-3)' }}>{d.sub}</span>}
              </span>
            </div>
            <div style={{ height: 8, background: 'var(--bg-2)', borderRadius: 4, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${w}%`, background: i === 0 ? 'var(--accent)' : `oklch(0.45 ${0.18 - i * 0.025} 270)`, borderRadius: 4, transition: 'width 0.3s ease-out' }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ── Data ──────────────────────────────────────────────────────────────────────
const MONTHLY_LEADS = [{label:'Nov',value:14},{label:'Des',value:18},{label:'Jan',value:21},{label:'Feb',value:19},{label:'Mar',value:26},{label:'Apr',value:23}]
const INQUIRY_TREND = [{label:'Nov',value:22},{label:'Des',value:29},{label:'Jan',value:33},{label:'Feb',value:38},{label:'Mar',value:41},{label:'Apr',value:47}]
const CUSTOMER_FUNNEL = [{label:'Prospek masuk',value:78},{label:'Sudah dihubungi',value:54},{label:'Qualified',value:38},{label:'Handover ke Marketing',value:24}]
const INQUIRY_SOURCE = [{label:'Cold Call',value:19,sub:'40%'},{label:'Referral',value:14,sub:'30%'},{label:'Website / Form',value:9,sub:'19%'},{label:'Pameran / Event',value:5,sub:'11%'}]

const RECENT_CUSTOMERS = CUSTOMERS.slice(0, 6).map((c, i) => ({ ...c, sc: CUSTOMER_STATUS_COLOR[c.status] ?? 'oklch(0.55 0.15 250)', when: ['1j','3j','5j','1h','2h','2h'][i] }))
const RECENT_INQUIRIES = INQUIRIES.slice(0, 5).map((inq, i) => ({ ...inq, when: ['1j','3j','5j','1h','2h'][i] }))

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Dashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <KPICard label="Customer Baru" value={23} change={15} changeLabel="vs bulan lalu" spark={[14,18,21,19,26,23]} delay={0} accent="var(--accent)" />
        <KPICard label="Inquiry Masuk" value={47} change={22} changeLabel="bulan ini" spark={[22,29,33,38,41,47]} sparkColor="oklch(0.55 0.16 200)" delay={120} accent="oklch(0.55 0.16 200)" />
        <KPICard label="Handover ke Marketing" value={24} change={8} changeLabel="bulan ini" spark={[12,15,16,18,20,24]} sparkColor="oklch(0.6 0.16 155)" delay={240} accent="oklch(0.6 0.16 155)" />
        <KPICard label="Conversion Rate" value={31} format={v => v + '%'} change={4} changeLabel="vs bulan lalu" spark={[22,25,26,27,29,31]} sparkColor="oklch(0.65 0.16 80)" delay={360} accent="oklch(0.65 0.16 80)" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12,1fr)', gap: 16 }}>
        <Card title="Customer Baru per Bulan" subtitle="Tren akuisisi customer baru" action={<Tag color="oklch(0.55 0.15 250)">↑ 21% MoM</Tag>} style={{ gridColumn: 'span 8' }}>
          <AreaLine data={MONTHLY_LEADS} height={220} delay={400} />
        </Card>
        <Card title="Pipeline Customer" subtitle="Dari prospek hingga handover" style={{ gridColumn: 'span 4' }}>
          <Funnel stages={CUSTOMER_FUNNEL} delay={500} />
        </Card>
        <Card title="Volume Inquiry per Bulan" subtitle="Jumlah inquiry yang dicatat" action={<Tag color="oklch(0.55 0.16 200)">↑ 14% MoM</Tag>} style={{ gridColumn: 'span 7' }}>
          <AreaLine data={INQUIRY_TREND} height={200} stroke="oklch(0.55 0.18 200)" delay={450} />
        </Card>
        <Card title="Sumber Inquiry" subtitle="Channel yang menghasilkan inquiry" style={{ gridColumn: 'span 5' }}>
          <BarChart data={INQUIRY_SOURCE} delay={500} valueFormat={v => v + ' inq'} />
        </Card>
        <Card title="Customer Terbaru" subtitle="6 customer terakhir ditambahkan" action={<a href="#" onClick={e => e.preventDefault()} style={{ fontSize: 12, color: 'var(--accent)', textDecoration: 'none', fontWeight: 500 }}>Lihat semua →</a>} style={{ gridColumn: 'span 7' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {RECENT_CUSTOMERS.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < RECENT_CUSTOMERS.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ width: 32, height: 32, borderRadius: 16, background: `linear-gradient(135deg,oklch(0.65 0.13 ${220 + i * 20}),oklch(0.5 0.16 ${240 + i * 15}))`, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600, flexShrink: 0 }}>{c.name.split(' ').map(w => w[0]).slice(0, 2).join('')}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-1)' }}>{c.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{c.marketing} · {c.city}</div>
                </div>
                <Tag color={c.sc}>{c.status}</Tag>
                <span style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace', flexShrink: 0 }}>{c.when}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Inquiry Terbaru" subtitle="5 inquiry terakhir dicatat" style={{ gridColumn: 'span 5' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {RECENT_INQUIRIES.map((inq, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', padding: '10px 0', borderBottom: i < RECENT_INQUIRIES.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 3 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-1)' }}>{inq.customer}</div>
                  <span style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace' }}>{inq.when}</span>
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{inq.incoterm} · {inq.pol} → {inq.pod}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
                  <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{inq.qty}</span>
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: inq.quotation === 'SUDAH' ? 'oklch(0.5 0.16 145)' : 'oklch(0.55 0.18 25)' }}>{inq.quotation}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
