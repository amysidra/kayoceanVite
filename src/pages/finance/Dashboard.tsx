import { useState, useEffect, useId } from 'react'
import Card from '../../components/Card'
import Tag from '../../components/Tag'

const ACCENT  = 'oklch(0.52 0.15 220)'
const GREEN   = 'oklch(0.5 0.16 145)'
const ORANGE  = 'oklch(0.52 0.19 50)'
const RED     = 'oklch(0.52 0.19 10)'

function useMountProgress(durationMs = 900, delayMs = 0) {
  const [prog, setProg] = useState(0)
  useEffect(() => {
    let raf: number
    const t0 = setTimeout(() => {
      const start = Date.now()
      const tick = () => { const t = Math.min(1, (Date.now() - start) / durationMs); setProg(t); if (t < 1) raf = requestAnimationFrame(tick) }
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
      const tick = () => { const t = Math.min(1, (Date.now() - start) / 900); setN(value * (1 - Math.pow(1 - t, 3))); if (t >= 1) clearInterval(interval) }
      tick(); interval = setInterval(tick, 16)
    }, delay)
    const fallback = setTimeout(() => { setN(value); clearInterval(interval) }, delay + 960)
    return () => { clearTimeout(t0); clearTimeout(fallback); clearInterval(interval) }
  }, [value, delay])
  return <>{format(Number.isInteger(value) ? Math.round(n) : Number(n.toFixed(1)))}</>
}

function Sparkline({ data, color = ACCENT, width = 80, height = 28, delay = 0 }: { data: number[]; color?: string; width?: number; height?: number; delay?: number }) {
  const id = useId()
  const max = Math.max(...data), min = Math.min(...data), range = Math.max(1, max - min)
  const pts = data.map((v, i) => [(width * i) / (data.length - 1), height - ((v - min) / range) * (height - 4) - 2] as [number, number])
  const pathD = pts.reduce((a, [x, y], i) => a + (i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`), '')
  const prog = useMountProgress(800, delay)
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ display: 'block', overflow: 'visible' }}>
      <defs><clipPath id={`s-${id}`}><rect x={0} y={0} width={width * prog} height={height} /></clipPath></defs>
      <g clipPath={`url(#s-${id})`}><path d={pathD} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></g>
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

function DualLine({ data, stroke1, stroke2, label1, label2, height = 220, delay = 0 }: {
  data: { label: string; v1: number; v2: number }[]; stroke1: string; stroke2: string; label1: string; label2: string; height?: number; delay?: number
}) {
  const id = useId()
  const prog = useMountProgress(900, delay)
  const W = 600, PX = 40, PYT = 16
  const allVals = data.flatMap(d => [d.v1, d.v2])
  const yMin = Math.min(...allVals) * 0.85, yMax = Math.max(...allVals) * 1.1, yR = yMax - yMin
  const iH = height - PYT - 24
  const toY = (v: number) => PYT + iH - ((v - yMin) / yR) * iH
  const pts1 = data.map((d, i) => ({ x: PX + (i / (data.length - 1)) * (W - 2 * PX), y: toY(d.v1), label: d.label, value: d.v1 }))
  const pts2 = data.map((d, i) => ({ x: PX + (i / (data.length - 1)) * (W - 2 * PX), y: toY(d.v2), label: d.label, value: d.v2 }))
  const line1 = pts1.reduce((a, p, i) => a + (i === 0 ? `M ${p.x} ${p.y}` : ` L ${p.x} ${p.y}`), '')
  const line2 = pts2.reduce((a, p, i) => a + (i === 0 ? `M ${p.x} ${p.y}` : ` L ${p.x} ${p.y}`), '')
  const fmt = (v: number) => `${(v / 1000).toFixed(0)} M`
  return (
    <div>
      <div style={{ display: 'flex', gap: 20, marginBottom: 12 }}>
        {[{stroke: stroke1, label: label1},{stroke: stroke2, label: label2}].map(l => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <div style={{ width: 20, height: 2, background: l.stroke, borderRadius: 1 }} />
            <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{l.label}</span>
          </div>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${height}`} width="100%" height={height}>
        <defs><clipPath id={`dl-${id}`}><rect x={0} y={0} width={W * prog} height={height} /></clipPath></defs>
        {[0, 0.5, 1].map((t, i) => { const v = yMin + t * yR, y = toY(v); return (<g key={i}><line x1={PX} x2={W - PX} y1={y} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray={i === 0 ? '0' : '2 4'} /><text x={PX - 4} y={y + 4} fill="var(--text-3)" fontSize="10" textAnchor="end" fontFamily="ui-monospace,monospace">{fmt(v)}</text></g>) })}
        {pts1.map((p, i) => <text key={i} x={p.x} y={height - 6} fill="var(--text-3)" fontSize="10" textAnchor="middle">{p.label}</text>)}
        <g clipPath={`url(#dl-${id})`}>
          <path d={line1} fill="none" stroke={stroke1} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d={line2} fill="none" stroke={stroke2} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="6 3" />
        </g>
        {pts1.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={3 * Math.max(0, Math.min(1, prog * pts1.length - i))} fill="var(--surface)" stroke={stroke1} strokeWidth="1.5" />)}
        {pts2.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={3 * Math.max(0, Math.min(1, prog * pts2.length - i))} fill="var(--surface)" stroke={stroke2} strokeWidth="1.5" />)}
      </svg>
    </div>
  )
}

function DonutChart({ data, centerLabel = 'total', delay = 0 }: { data: { label: string; value: number; color: string }[]; centerLabel?: string; delay?: number }) {
  const prog = useMountProgress(900, delay)
  const total = data.reduce((s, d) => s + d.value, 0)
  let cumAngle = -Math.PI / 2
  const R = 58, r = 34, cx = 78, cy = 78
  const slices = data.map(d => {
    const frac = total > 0 ? (d.value / total) * prog : 0
    const startAngle = cumAngle, endAngle = cumAngle + frac * 2 * Math.PI; cumAngle = endAngle
    const x1 = cx + R * Math.cos(startAngle), y1 = cy + R * Math.sin(startAngle), x2 = cx + R * Math.cos(endAngle), y2 = cy + R * Math.sin(endAngle)
    const ix1 = cx + r * Math.cos(startAngle), iy1 = cy + r * Math.sin(startAngle), ix2 = cx + r * Math.cos(endAngle), iy2 = cy + r * Math.sin(endAngle)
    const large = frac * 2 * Math.PI > Math.PI ? 1 : 0
    return { ...d, path: `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} L ${ix2} ${iy2} A ${r} ${r} 0 ${large} 0 ${ix1} ${iy1} Z` }
  })
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <svg width="156" height="156" viewBox="0 0 156 156" style={{ flexShrink: 0 }}>
        {slices.map((s, i) => <path key={i} d={s.path} fill={s.color} stroke="var(--surface)" strokeWidth="2" />)}
        <text x={cx} y={cy - 6} textAnchor="middle" fontSize="20" fontWeight="600" fill="var(--text-1)" fontFamily="'Poppins',sans-serif">{total}</text>
        <text x={cx} y={cy + 12} textAnchor="middle" fontSize="10" fill="var(--text-3)">{centerLabel}</text>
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

function BarChart({ data, delay = 0, valueFormat = (v: number) => String(v) }: { data: { label: string; value: number; sub?: string }[]; delay?: number; valueFormat?: (v: number) => string }) {
  const max = Math.max(...data.map(d => d.value))
  const prog = useMountProgress(900, delay)
  const COLS = [ACCENT, 'oklch(0.58 0.13 228)', 'oklch(0.62 0.11 235)', 'oklch(0.66 0.09 242)', 'oklch(0.70 0.07 250)']
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {data.map((d, i) => {
        const w = (d.value / max) * 100 * Math.min(1, Math.max(0, prog * data.length - i))
        return (
          <div key={d.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: 'var(--text-1)', fontWeight: 500 }}>{d.label}</span>
              <span style={{ fontSize: 13, color: 'var(--text-2)', fontFamily: 'ui-monospace,monospace', fontWeight: 500 }}>{valueFormat(d.value)}</span>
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

const jt = (v: number) => `Rp ${v.toLocaleString('id-ID')} jt`

const REV_COST = [
  { label:'Nov', v1:712, v2:448 }, { label:'Des', v1:768, v2:487 },
  { label:'Jan', v1:695, v2:431 }, { label:'Feb', v1:801, v2:503 },
  { label:'Mar', v1:823, v2:512 }, { label:'Apr', v1:847, v2:523 },
]
const INV_STATUS = [
  { label:'Lunas',    value:24, color:GREEN },
  { label:'Menunggu', value:8,  color:ORANGE },
  { label:'Overdue',  value:3,  color:RED },
]
const AR_AGING = [
  { label:'< 30 hari',  value:87 },
  { label:'31-60 hari', value:24 },
  { label:'61-90 hari', value:11 },
  { label:'> 90 hari',  value:6 },
]
const TOP_CUSTOMER = [
  { label:'PT Samudera Berkat',  value:124, sub:'Rp 124 jt' },
  { label:'CV Nusantara Trans',  value:98,  sub:'Rp 98 jt' },
  { label:'PT Maju Bersama',     value:87,  sub:'Rp 87 jt' },
  { label:'PT Lautan Mas',       value:76,  sub:'Rp 76 jt' },
  { label:'CV Tirta Jaya',       value:63,  sub:'Rp 63 jt' },
]
const RECENT_INV = [
  { no:'INV-2024-047', customer:'PT Samudera Berkat', so:'SO-047', amount:'Rp 12.500.000', terbit:'30 Apr', jatuh:'14 Mei', status:'Menunggu' },
  { no:'INV-2024-046', customer:'CV Nusantara Trans',  so:'SO-046', amount:'Rp 8.200.000',  terbit:'30 Apr', jatuh:'14 Mei', status:'Menunggu' },
  { no:'INV-2024-045', customer:'PT Maju Bersama',    so:'SO-045', amount:'Rp 15.750.000', terbit:'29 Apr', jatuh:'13 Mei', status:'Lunas' },
  { no:'INV-2024-044', customer:'PT Lautan Mas',      so:'SO-044', amount:'Rp 9.800.000',  terbit:'29 Apr', jatuh:'13 Mei', status:'Lunas' },
  { no:'INV-2024-043', customer:'CV Tirta Jaya',      so:'SO-043', amount:'Rp 6.300.000',  terbit:'28 Apr', jatuh:'12 Mei', status:'Overdue' },
]
const INV_STATUS_COLOR: Record<string, string> = { 'Lunas':GREEN, 'Menunggu':ORANGE, 'Overdue':RED }

export default function Dashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <KPICard label="Revenue Bulan Ini"  value={847} format={v => `Rp ${v} jt`} change={8}   changeLabel="vs bulan lalu" spark={[712,768,695,801,823,847]} sparkColor={ACCENT}  delay={0}   accent={ACCENT} />
        <KPICard label="Biaya Vendor"       value={523} format={v => `Rp ${v} jt`} change={5}   changeLabel="vs bulan lalu" spark={[448,487,431,503,512,523]} sparkColor={ORANGE} delay={120} accent={ORANGE} />
        <KPICard label="Gross Profit"       value={324} format={v => `Rp ${v} jt`} change={12}  changeLabel="margin 38%"    spark={[264,281,264,298,311,324]} sparkColor={GREEN}  delay={240} accent={GREEN} />
        <KPICard label="Outstanding AR"     value={128} format={v => `Rp ${v} jt`} change={-15} changeLabel="vs bulan lalu" spark={[178,165,152,141,148,128]} sparkColor={RED}   delay={360} accent={RED} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12,1fr)', gap: 16 }}>
        <Card title="Revenue vs Biaya Vendor" subtitle="Perbandingan pendapatan & pengeluaran (juta Rp)" style={{ gridColumn: 'span 8' }}>
          <DualLine data={REV_COST} stroke1={ACCENT} stroke2={ORANGE} label1="Revenue" label2="Biaya Vendor" height={220} delay={400} />
        </Card>
        <Card title="Status Invoice Keluar" subtitle="35 invoice bulan ini" style={{ gridColumn: 'span 4' }}>
          <DonutChart data={INV_STATUS} centerLabel="invoice" delay={500} />
        </Card>

        <Card title="AR Aging" subtitle="Piutang berdasarkan umur (juta Rp)" style={{ gridColumn: 'span 5' }}>
          <BarChart data={AR_AGING} delay={450} valueFormat={v => jt(v)} />
        </Card>
        <Card title="Top 5 Customer by Revenue" subtitle="Kontribusi pendapatan bulan ini" style={{ gridColumn: 'span 7' }}>
          <BarChart data={TOP_CUSTOMER} delay={500} valueFormat={v => v + ' jt'} />
        </Card>

        <Card title="Invoice Terbaru" subtitle="5 invoice keluar terakhir" style={{ gridColumn: 'span 12' }}>
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr 100px 140px 80px 80px 100px', gap: '8px 16px', padding: '0 0 8px', borderBottom: '1px solid var(--border)', marginBottom: 4 }}>
              {['No Invoice','Customer','SO Ref','Jumlah','Terbit','Jatuh Tempo','Status'].map(h => (
                <span key={h} style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.8 }}>{h}</span>
              ))}
            </div>
            {RECENT_INV.map((row, i) => (
              <div key={row.no} style={{ display: 'grid', gridTemplateColumns: '160px 1fr 100px 140px 80px 80px 100px', gap: '8px 16px', padding: '10px 0', borderBottom: i < 4 ? '1px solid var(--border)' : 'none', alignItems: 'center' }}>
                <span style={{ fontSize: 11.5, fontFamily: 'ui-monospace,monospace', color: ACCENT, fontWeight: 600 }}>{row.no}</span>
                <span style={{ fontSize: 13, color: 'var(--text-1)', fontWeight: 500 }}>{row.customer}</span>
                <span style={{ fontSize: 12, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace' }}>{row.so}</span>
                <span style={{ fontSize: 12.5, color: 'var(--text-1)', fontWeight: 500, fontFamily: 'ui-monospace,monospace' }}>{row.amount}</span>
                <span style={{ fontSize: 11.5, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace' }}>{row.terbit}</span>
                <span style={{ fontSize: 11.5, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace' }}>{row.jatuh}</span>
                <Tag color={INV_STATUS_COLOR[row.status] ?? 'oklch(0.55 0.15 250)'}>{row.status}</Tag>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
