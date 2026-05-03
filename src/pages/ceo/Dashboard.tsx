import { useState, useEffect, useId } from 'react'
import Card from '../../components/Card'
import Tag from '../../components/Tag'

const ACCENT  = 'oklch(0.40 0.10 260)'
const GREEN   = 'oklch(0.5 0.16 145)'
const ORANGE  = 'oklch(0.52 0.19 50)'
const RED     = 'oklch(0.52 0.19 10)'
const TEAL    = 'oklch(0.50 0.17 155)'
const BLUE    = 'oklch(0.52 0.15 220)'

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
  const ArrowUp   = <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 10V2M2.5 5.5L6 2l3.5 3.5"/></svg>
  const ArrowDown = <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2v8M2.5 6.5L6 10l3.5-3.5"/></svg>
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
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, padding: '2px 6px', borderRadius: 4, background: pos ? 'oklch(0.65 0.15 155 / 0.10)' : 'oklch(0.6 0.18 30 / 0.10)', color: pos ? GREEN : RED, fontWeight: 600, fontFamily: 'ui-monospace,monospace', fontSize: 11 }}>
          {pos ? ArrowUp : ArrowDown}{Math.abs(change)}%
        </span>
        <span style={{ color: 'var(--text-3)' }}>{changeLabel}</span>
      </div>
    </div>
  )
}

function AreaLine({ data, height = 200, stroke = ACCENT, delay = 0 }: { data: { label: string; value: number }[]; height?: number; stroke?: string; delay?: number }) {
  const id = useId()
  const [hover, setHover] = useState<number | null>(null)
  const prog = useMountProgress(900, delay)
  const W = 600, PX = 32, PYT = 16
  const vals = data.map(d => d.value)
  const yMin = Math.min(...vals) * 0.80, yMax = Math.max(...vals) * 1.12, yR = yMax - yMin
  const iH = height - PYT - 24
  const pts = data.map((d, i) => ({ x: PX + (i / (data.length - 1)) * (W - 2 * PX), y: PYT + iH - ((d.value - yMin) / yR) * iH, label: d.label, value: d.value }))
  const line = pts.reduce((a, p, i) => a + (i === 0 ? `M ${p.x} ${p.y}` : ` L ${p.x} ${p.y}`), '')
  const area = `${line} L ${pts[pts.length-1].x} ${PYT+iH} L ${pts[0].x} ${PYT+iH} Z`
  return (
    <svg viewBox={`0 0 ${W} ${height}`} width="100%" height={height}
      onMouseLeave={() => setHover(null)}
      onMouseMove={e => { const rect = (e.currentTarget as SVGSVGElement).getBoundingClientRect(); const mx = ((e.clientX - rect.left) / rect.width) * W; let best = 0; pts.forEach((p, i) => { if (Math.abs(p.x - mx) < Math.abs(pts[best].x - mx)) best = i }); setHover(best) }}>
      <defs>
        <linearGradient id={`g-${id}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor={stroke} stopOpacity="0.18"/><stop offset="100%" stopColor={stroke} stopOpacity="0"/></linearGradient>
        <clipPath id={`c-${id}`}><rect x={0} y={0} width={W * prog} height={height}/></clipPath>
      </defs>
      {[0,0.5,1].map((t,i) => { const v = yMin+t*yR, y = PYT+iH-((v-yMin)/yR)*iH; return (<g key={i}><line x1={PX} x2={W-PX} y1={y} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray={i===0?'0':'2 4'}/><text x={W-PX} y={y-4} fill="var(--text-3)" fontSize="10" textAnchor="end" fontFamily="ui-monospace,monospace">{Math.round(v)}</text></g>) })}
      {pts.map((p,i) => <text key={i} x={p.x} y={height-8} fill="var(--text-3)" fontSize="10" textAnchor="middle">{p.label}</text>)}
      <g clipPath={`url(#c-${id})`}><path d={area} fill={`url(#g-${id})`}/><path d={line} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></g>
      {pts.map((p,i) => <circle key={i} cx={p.x} cy={p.y} r={3*Math.max(0,Math.min(1,prog*pts.length-i))} fill="var(--surface)" stroke={stroke} strokeWidth="1.5"/>)}
      {hover!=null && prog>0.95 && (
        <g>
          <line x1={pts[hover].x} x2={pts[hover].x} y1={PYT} y2={PYT+iH} stroke={stroke} strokeWidth="1" strokeDasharray="2 3" opacity="0.5"/>
          <circle cx={pts[hover].x} cy={pts[hover].y} r="5" fill={stroke}/><circle cx={pts[hover].x} cy={pts[hover].y} r="3" fill="var(--surface)"/>
          <g transform={`translate(${Math.min(W-90,Math.max(8,pts[hover].x-45))},${Math.max(8,pts[hover].y-38)})`}>
            <rect width="90" height="32" rx="4" fill="var(--text-1)"/>
            <text x="8" y="13" fill="var(--bg)" fontSize="10" opacity="0.65">{pts[hover].label}</text>
            <text x="8" y="26" fill="var(--bg)" fontSize="12" fontWeight="600">{pts[hover].value}</text>
          </g>
        </g>
      )}
    </svg>
  )
}

function DualLine({ data, stroke1, stroke2, label1, label2, height = 220, delay = 0, fmt = (v:number) => String(v) }: {
  data: { label: string; v1: number; v2: number }[]; stroke1: string; stroke2: string; label1: string; label2: string; height?: number; delay?: number; fmt?: (v:number) => string
}) {
  const id = useId()
  const prog = useMountProgress(900, delay)
  const W = 600, PX = 44, PYT = 16
  const allVals = data.flatMap(d => [d.v1, d.v2])
  const yMin = Math.min(...allVals)*0.85, yMax = Math.max(...allVals)*1.1, yR = yMax-yMin
  const iH = height-PYT-24
  const toY = (v: number) => PYT+iH-((v-yMin)/yR)*iH
  const pts1 = data.map((d,i) => ({ x: PX+(i/(data.length-1))*(W-2*PX), y: toY(d.v1), label: d.label, value: d.v1 }))
  const pts2 = data.map((d,i) => ({ x: PX+(i/(data.length-1))*(W-2*PX), y: toY(d.v2), label: d.label, value: d.v2 }))
  const line1 = pts1.reduce((a,p,i) => a+(i===0?`M ${p.x} ${p.y}`:`L ${p.x} ${p.y}`),'')
  const line2 = pts2.reduce((a,p,i) => a+(i===0?`M ${p.x} ${p.y}`:`L ${p.x} ${p.y}`),'')
  return (
    <div>
      <div style={{ display:'flex', gap:20, marginBottom:12 }}>
        {[{s:stroke1,l:label1},{s:stroke2,l:label2}].map(x => (
          <div key={x.l} style={{ display:'flex', alignItems:'center', gap:7 }}>
            <div style={{ width:20, height:2, background:x.s, borderRadius:1 }}/>
            <span style={{ fontSize:11.5, color:'var(--text-3)' }}>{x.l}</span>
          </div>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${height}`} width="100%" height={height}>
        <defs><clipPath id={`dl-${id}`}><rect x={0} y={0} width={W*prog} height={height}/></clipPath></defs>
        {[0,0.5,1].map((t,i) => { const v=yMin+t*yR, y=toY(v); return (<g key={i}><line x1={PX} x2={W-PX} y1={y} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray={i===0?'0':'2 4'}/><text x={PX-6} y={y+4} fill="var(--text-3)" fontSize="10" textAnchor="end" fontFamily="ui-monospace,monospace">{fmt(v)}</text></g>) })}
        {pts1.map((p,i) => <text key={i} x={p.x} y={height-6} fill="var(--text-3)" fontSize="10" textAnchor="middle">{p.label}</text>)}
        <g clipPath={`url(#dl-${id})`}>
          <path d={line1} fill="none" stroke={stroke1} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d={line2} fill="none" stroke={stroke2} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="6 3"/>
        </g>
        {pts1.map((p,i) => <circle key={i} cx={p.x} cy={p.y} r={3*Math.max(0,Math.min(1,prog*pts1.length-i))} fill="var(--surface)" stroke={stroke1} strokeWidth="1.5"/>)}
        {pts2.map((p,i) => <circle key={i} cx={p.x} cy={p.y} r={3*Math.max(0,Math.min(1,prog*pts2.length-i))} fill="var(--surface)" stroke={stroke2} strokeWidth="1.5"/>)}
      </svg>
    </div>
  )
}

function Funnel({ stages, delay = 0, color = ACCENT }: { stages: { label: string; value: number }[]; delay?: number; color?: string }) {
  const max = stages[0]?.value || 1
  const prog = useMountProgress(900, delay)
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
      {stages.map((s,i) => {
        const w = (5+95*(s.value/max))*Math.min(1,Math.max(0,prog*stages.length-i))
        const conv = i===0 ? null : Math.round((s.value/stages[0].value)*100)
        return (
          <div key={s.label}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:5 }}>
              <span style={{ fontSize:12.5, color:'var(--text-2)' }}>{s.label}</span>
              <span style={{ fontSize:12, color:'var(--text-3)', fontFamily:'ui-monospace,monospace' }}>
                {s.value}{conv!=null && <span style={{ marginLeft:8, color:'var(--text-3)' }}>{conv}%</span>}
              </span>
            </div>
            <div style={{ height:24, width:`${w}%`, background:`linear-gradient(90deg,${color} 0%,color-mix(in oklch,${color} 60%,transparent) 100%)`, opacity:1-i*0.12, borderRadius:4, transition:'width 0.25s ease-out' }}/>
          </div>
        )
      })}
    </div>
  )
}

function BarChart({ data, delay = 0, valueFormat = (v:number) => String(v), colors }: {
  data: { label: string; value: number; sub?: string }[]; delay?: number; valueFormat?: (v:number) => string; colors?: string[]
}) {
  const max = Math.max(...data.map(d => d.value))
  const prog = useMountProgress(900, delay)
  const COLS = colors ?? [ACCENT,'oklch(0.45 0.12 265)','oklch(0.50 0.14 260)','oklch(0.55 0.10 255)','oklch(0.60 0.08 250)']
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
      {data.map((d,i) => {
        const w = (d.value/max)*100*Math.min(1,Math.max(0,prog*data.length-i))
        return (
          <div key={d.label}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:6 }}>
              <span style={{ fontSize:13, color:'var(--text-1)', fontWeight:500 }}>{d.label}</span>
              <span style={{ fontSize:13, color:'var(--text-2)', fontFamily:'ui-monospace,monospace', fontWeight:500 }}>{valueFormat(d.value)}{d.sub && <span style={{ marginLeft:8, fontSize:11, color:'var(--text-3)' }}>{d.sub}</span>}</span>
            </div>
            <div style={{ height:8, background:'var(--bg-2)', borderRadius:4, overflow:'hidden' }}>
              <div style={{ height:'100%', width:`${w}%`, background:COLS[i%COLS.length], borderRadius:4, transition:'width 0.3s ease-out' }}/>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ── Data ──────────────────────────────────────────────────────────────────────
const LEAD_CUSTOMER  = [{label:'Nov',value:11},{label:'Des',value:14},{label:'Jan',value:12},{label:'Feb',value:16},{label:'Mar',value:15},{label:'Apr',value:18}]
const SALES_FUNNEL   = [{label:'Customer Aktif',value:148},{label:'Qualified',value:89},{label:'Inquiry Masuk',value:74},{label:'Penawaran Dikirim',value:22},{label:'Deal Closed',value:15}]
const PENJUALAN_MKT  = [
  { label:'Andini Putri',   value:7,  sub:'Rp 247 jt' },
  { label:'Bagus Pradana',  value:4,  sub:'Rp 148 jt' },
  { label:'Citra Hastuti',  value:3,  sub:'Rp 112 jt' },
  { label:'Dimas Setiawan', value:1,  sub:'Rp 38 jt' },
]
const REV_COST = [
  { label:'Nov', v1:712, v2:448 }, { label:'Des', v1:768, v2:487 },
  { label:'Jan', v1:695, v2:431 }, { label:'Feb', v1:801, v2:503 },
  { label:'Mar', v1:823, v2:512 }, { label:'Apr', v1:847, v2:523 },
]
const CSO_KPI_MONTHLY = [
  { label:'Nov', value:18 }, { label:'Des', value:22 }, { label:'Jan', value:19 },
  { label:'Feb', value:25 }, { label:'Mar', value:28 }, { label:'Apr', value:24 },
]
const FOLLOWUP_LIST = [
  { so:'SO-2024-047', customer:'PT Samudera Berkat',  status:'Dokumen Proses', pic:'Budi S.',  due:'3 Mei' },
  { so:'SO-2024-046', customer:'CV Nusantara Trans',  status:'Invoice Dikirim',pic:'Budi S.',  due:'4 Mei' },
  { so:'SO-2024-044', customer:'PT Lautan Mas',       status:'In Progress',    pic:'Rina H.',  due:'5 Mei' },
  { so:'SO-2024-041', customer:'PT Bumi Logistik',    status:'Hold',           pic:'Budi S.',  due:'6 Mei' },
  { so:'SO-2024-039', customer:'CV Global Cargo',     status:'In Progress',    pic:'Rina H.',  due:'7 Mei' },
]
const FU_STATUS_COLOR: Record<string,string> = {
  'Dokumen Proses':'oklch(0.52 0.19 50)', 'Invoice Dikirim':BLUE,
  'In Progress':RED, 'Hold':'oklch(0.55 0.15 250)', 'Selesai':GREEN,
}

export default function Dashboard() {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>

      {/* Row 1 — KPI */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16 }}>
        <KPICard label="Customer Baru"    value={18}  change={12}  changeLabel="vs bulan lalu"    spark={[11,14,12,16,15,18]}  sparkColor={ACCENT}  delay={0}   accent={ACCENT} />
        <KPICard label="Total Penawaran"  value={74}  change={18}  changeLabel="bulan ini"         spark={[48,55,52,61,68,74]}  sparkColor={ORANGE}  delay={120} accent={ORANGE} />
        <KPICard label="Deal Closed"      value={15}  change={25}  changeLabel="vs bulan lalu"    spark={[8,11,9,14,17,15]}    sparkColor={GREEN}   delay={240} accent={GREEN} />
        <KPICard label="Revenue Apr"      value={847} format={v=>`Rp ${v} jt`} change={8} changeLabel="vs bulan lalu" spark={[712,768,695,801,823,847]} sparkColor={BLUE} delay={360} accent={BLUE} />
      </div>

      {/* Row 2 — Lead Customer + Funnel */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(12,1fr)', gap:16 }}>
        <Card title="Lead New Customer" subtitle="Pertumbuhan customer baru per bulan" action={<Tag color={GREEN}>↑ 12% MoM</Tag>} style={{ gridColumn:'span 8' }}>
          <AreaLine data={LEAD_CUSTOMER} height={220} stroke={ACCENT} delay={400}/>
        </Card>
        <Card title="Funnel Konversi" subtitle="Customer → Deal Closed" style={{ gridColumn:'span 4' }}>
          <Funnel stages={SALES_FUNNEL} delay={450} color={ORANGE}/>
        </Card>
      </div>

      {/* Row 3 — Penjualan per Marketing + CSO Snapshot */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(12,1fr)', gap:16 }}>
        <Card title="Total Penjualan per Marketing" subtitle="Deal closed & nilai revenue bulan ini" style={{ gridColumn:'span 7' }}>
          <BarChart data={PENJUALAN_MKT} delay={400} valueFormat={v => `${v} deal`}
            colors={[ACCENT,'oklch(0.46 0.11 265)','oklch(0.52 0.09 260)','oklch(0.58 0.07 255)']}/>
        </Card>

        <Card title="CSO Snapshot" subtitle="Performa operasional bulan ini" style={{ gridColumn:'span 5' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            {[
              { label:'Job Aktif',           value:'24',   color:RED,    sub:'target 30' },
              { label:'Dokumen Selesai',      value:'186',  color:GREEN,  sub:'↑ 22%' },
              { label:'Komplain Open',        value:'3',    color:ORANGE, sub:'dari 25 total' },
              { label:'KPI Pemenuhan',        value:'91%',  color:BLUE,   sub:'target 90%' },
            ].map(item => (
              <div key={item.label} style={{ padding:'14px 16px', borderRadius:10, border:`1px solid color-mix(in oklch,${item.color} 25%,var(--border))`, background:`color-mix(in oklch,${item.color} 5%,var(--surface))` }}>
                <div style={{ fontSize:11, color:'var(--text-3)', marginBottom:8, fontWeight:500, textTransform:'uppercase', letterSpacing:0.8 }}>{item.label}</div>
                <div style={{ fontFamily:'"Poppins",sans-serif', fontSize:28, fontWeight:400, color:item.color, lineHeight:1, marginBottom:4 }}>{item.value}</div>
                <div style={{ fontSize:11, color:'var(--text-3)' }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Row 4 — Revenue vs Vendor + Complain */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(12,1fr)', gap:16 }}>
        <Card title="Total Penjualan — Revenue vs Biaya Vendor" subtitle="Perbandingan 6 bulan terakhir (juta Rp)" style={{ gridColumn:'span 8' }}>
          <DualLine data={REV_COST} stroke1={BLUE} stroke2={ORANGE} label1="Revenue" label2="Biaya Vendor"
            height={220} delay={400} fmt={v => `${Math.round(v/100)*100}`}/>
          <div style={{ display:'flex', gap:24, marginTop:16, paddingTop:16, borderTop:'1px solid var(--border)' }}>
            {[
              { label:'Total Revenue (Apr)', value:'Rp 847 jt', color:BLUE },
              { label:'Total Biaya Vendor',  value:'Rp 523 jt', color:ORANGE },
              { label:'Gross Profit',        value:'Rp 324 jt', color:GREEN },
              { label:'Margin',              value:'38%',        color:GREEN },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontSize:11, color:'var(--text-3)', marginBottom:4 }}>{s.label}</div>
                <div style={{ fontSize:16, fontWeight:600, color:s.color, fontFamily:'"Poppins",sans-serif' }}>{s.value}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Status Komplain CSO" subtitle="Penanganan complain bulan ini" style={{ gridColumn:'span 4' }}>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {[
              { label:'Total Komplain',        value:25, color:'var(--text-1)', bg:'var(--bg-2)' },
              { label:'Tertangani / Selesai',  value:22, color:GREEN,          bg:'oklch(0.5 0.16 145 / 0.08)' },
              { label:'On Progress',           value:3,  color:ORANGE,         bg:'oklch(0.52 0.19 50 / 0.08)' },
              { label:'Open / Belum Ditangani',value:0,  color:RED,            bg:'oklch(0.52 0.19 10 / 0.08)' },
            ].map(item => (
              <div key={item.label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px', borderRadius:8, background:item.bg }}>
                <span style={{ fontSize:12.5, color:'var(--text-2)' }}>{item.label}</span>
                <span style={{ fontSize:18, fontWeight:600, color:item.color, fontFamily:'"Poppins",sans-serif' }}>{item.value}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop:16, paddingTop:16, borderTop:'1px solid var(--border)' }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
              <span style={{ fontSize:12, color:'var(--text-3)' }}>Resolution Rate</span>
              <span style={{ fontSize:12, fontWeight:600, color:GREEN }}>88%</span>
            </div>
            <div style={{ height:8, background:'var(--bg-2)', borderRadius:4, overflow:'hidden' }}>
              <div style={{ height:'100%', width:'88%', background:GREEN, borderRadius:4 }}/>
            </div>
          </div>
        </Card>
      </div>

      {/* Row 5 — CSO KPI Trend + Follow Up */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(12,1fr)', gap:16 }}>
        <Card title="KPI CSO — Job per Bulan" subtitle="Jumlah job yang diselesaikan tim CSO" action={<Tag color={TEAL}>↑ 8% MoM</Tag>} style={{ gridColumn:'span 5' }}>
          <AreaLine data={CSO_KPI_MONTHLY} height={180} stroke={TEAL} delay={400}/>
        </Card>

        <Card title="Follow Up Pekerjaan CSO" subtitle="Job yang memerlukan tindak lanjut" style={{ gridColumn:'span 7' }}>
          <div>
            <div style={{ display:'grid', gridTemplateColumns:'110px 1fr 140px 80px 70px', gap:'8px 16px', padding:'0 0 8px', borderBottom:'1px solid var(--border)', marginBottom:4 }}>
              {['No SO','Customer','Status','PIC','Deadline'].map(h => (
                <span key={h} style={{ fontSize:11, fontWeight:600, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:0.8 }}>{h}</span>
              ))}
            </div>
            {FOLLOWUP_LIST.map((row,i) => (
              <div key={row.so} style={{ display:'grid', gridTemplateColumns:'110px 1fr 140px 80px 70px', gap:'8px 16px', padding:'9px 0', borderBottom:i<4?'1px solid var(--border)':'none', alignItems:'center' }}>
                <span style={{ fontSize:11.5, fontFamily:'ui-monospace,monospace', color:ACCENT, fontWeight:600 }}>{row.so}</span>
                <span style={{ fontSize:13, color:'var(--text-1)', fontWeight:500, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{row.customer}</span>
                <Tag color={FU_STATUS_COLOR[row.status] ?? 'oklch(0.55 0.15 250)'}>{row.status}</Tag>
                <span style={{ fontSize:12, color:'var(--text-2)' }}>{row.pic}</span>
                <span style={{ fontSize:11.5, color:'var(--text-3)', fontFamily:'ui-monospace,monospace' }}>{row.due}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

    </div>
  )
}
