import { useState } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.52 0.19 10)'

const DATA = [
  { trk:'TRK-047', customer:'PT Samudera Berkat', mode:'Sea Freight', vessel:'MSC VERA V.003',    origin:'Surabaya',    dest:'Singapore',   etd:'2 Mei',  eta:'5 Mei',  status:'In Transit' },
  { trk:'TRK-046', customer:'CV Nusantara Trans',  mode:'Trucking',    vessel:'B 5678 DEF',       origin:'Jakarta',     dest:'Bandung',     etd:'1 Mei',  eta:'1 Mei',  status:'Selesai' },
  { trk:'TRK-045', customer:'PT Maju Bersama',    mode:'Sea Freight', vessel:'EVER GIVEN V.141', origin:'Semarang',    dest:'Batam',       etd:'29 Apr', eta:'3 Mei',  status:'In Transit' },
  { trk:'TRK-044', customer:'PT Lautan Mas',      mode:'Trucking',    vessel:'B 1234 ABC',       origin:'Balikpapan',  dest:'Surabaya',    etd:'29 Apr', eta:'30 Apr', status:'Selesai' },
  { trk:'TRK-043', customer:'CV Tirta Jaya',      mode:'Trucking',    vessel:'BK 9012 GHI',      origin:'Medan',       dest:'Pekanbaru',   etd:'28 Apr', eta:'28 Apr', status:'Selesai' },
  { trk:'TRK-042', customer:'PT Bumi Logistik',   mode:'Sea Freight', vessel:'CSCL GLOBE V.047', origin:'Jakarta',     dest:'Surabaya',    etd:'3 Mei',  eta:'4 Mei',  status:'Menunggu' },
  { trk:'TRK-040', customer:'PT Indo Freight',    mode:'Air Freight', vessel:'Garuda GA-808',    origin:'Jakarta',     dest:'Medan',       etd:'2 Mei',  eta:'2 Mei',  status:'In Transit' },
  { trk:'TRK-039', customer:'PT Samudra Nusa',    mode:'Sea Freight', vessel:'COSCO STAR V.022', origin:'Makassar',    dest:'Jakarta',     etd:'5 Mei',  eta:'8 Mei',  status:'Menunggu' },
]

const STATUS_COLOR: Record<string,string> = {
  'In Transit': 'oklch(0.52 0.15 220)',
  'Selesai':    'oklch(0.5 0.16 145)',
  'Menunggu':   'oklch(0.52 0.19 50)',
  'Terlambat':  ACCENT,
}
const MODE_COLOR: Record<string,string> = {
  'Sea Freight':'oklch(0.52 0.15 220)',
  'Trucking':   'oklch(0.50 0.17 155)',
  'Air Freight':'oklch(0.52 0.19 50)',
}

const COLS = [
  { label:'No Tracking', w:'110px' },
  { label:'Customer',    w:'1fr' },
  { label:'Mode',        w:'120px' },
  { label:'Vessel / Kendaraan', w:'1fr' },
  { label:'Origin',      w:'110px' },
  { label:'Destination', w:'110px' },
  { label:'ETD',         w:'70px' },
  { label:'ETA',         w:'70px' },
  { label:'Status',      w:'110px' },
]
const gridCols = COLS.map(c => c.w).join(' ')

export default function Tracking() {
  const [q, setQ] = useState('')
  const rows = DATA.filter(r => [r.trk, r.customer, r.vessel, r.status].some(v => v.toLowerCase().includes(q.toLowerCase())))

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, padding:'0 12px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:8, height:38, flex:1, maxWidth:360 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari tracking, customer, vessel…" style={{ flex:1, border:0, outline:'none', background:'transparent', fontFamily:'inherit', fontSize:13, color:'var(--text-1)' }}/>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          {['Semua','In Transit','Menunggu','Selesai'].map(s => (
            <button key={s} style={{ padding:'6px 12px', border:'1px solid var(--border)', borderRadius:6, background:'var(--surface)', color:'var(--text-2)', fontSize:12, fontFamily:'inherit', cursor:'pointer' }}>{s}</button>
          ))}
        </div>
        <div style={{ flex:1 }}/>
        <span style={{ fontSize:12, color:'var(--text-3)' }}>{rows.length} shipment</span>
      </div>

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, overflow:'hidden' }}>
        <div style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'12px 20px', background:'var(--bg-2)', borderBottom:'1px solid var(--border)' }}>
          {COLS.map(c => <span key={c.label} style={{ fontSize:11, fontWeight:600, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:0.8 }}>{c.label}</span>)}
        </div>
        {rows.map((row, i) => (
          <div key={row.trk} style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'12px 20px', borderBottom:i < rows.length-1 ? '1px solid var(--border)' : 'none', alignItems:'center' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <span style={{ fontSize:11.5, fontFamily:'ui-monospace,monospace', color:ACCENT, fontWeight:600 }}>{row.trk}</span>
            <span style={{ fontSize:13, color:'var(--text-1)', fontWeight:500 }}>{row.customer}</span>
            <Tag color={MODE_COLOR[row.mode] ?? 'oklch(0.55 0.15 250)'}>{row.mode}</Tag>
            <span style={{ fontSize:12, color:'var(--text-2)' }}>{row.vessel}</span>
            <span style={{ fontSize:12, color:'var(--text-3)' }}>{row.origin}</span>
            <span style={{ fontSize:12, color:'var(--text-3)' }}>{row.dest}</span>
            <span style={{ fontSize:11.5, fontFamily:'ui-monospace,monospace', color:'var(--text-2)' }}>{row.etd}</span>
            <span style={{ fontSize:11.5, fontFamily:'ui-monospace,monospace', color:'var(--text-2)' }}>{row.eta}</span>
            <Tag color={STATUS_COLOR[row.status] ?? 'oklch(0.55 0.15 250)'}>{row.status}</Tag>
          </div>
        ))}
      </div>
    </div>
  )
}
