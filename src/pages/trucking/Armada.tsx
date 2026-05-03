import { useState } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.50 0.17 155)'

const DATA = [
  { kode:'TRK-01', tipe:'Truk Engkel',   plat:'B 1234 ABC', driver:'Hendra Wijaya',  km:'45.234', service:'15 Mar', status:'Aktif' },
  { kode:'TRK-02', tipe:'Truk Engkel',   plat:'B 5678 DEF', driver:'Doni Prasetyo',  km:'38.890', service:'20 Mar', status:'Aktif' },
  { kode:'TRK-03', tipe:'Truk Engkel',   plat:'B 9012 GHI', driver:'Rudi Hartono',   km:'52.100', service:'10 Mar', status:'Aktif' },
  { kode:'TRK-04', tipe:'Truk CDD',      plat:'B 3456 JKL', driver:'Bima Saputra',   km:'29.445', service:'25 Mar', status:'Aktif' },
  { kode:'TRK-05', tipe:'Truk CDD',      plat:'B 7890 MNO', driver:'Eko Wibowo',     km:'41.320', service:'18 Mar', status:'Aktif' },
  { kode:'TRK-06', tipe:'Truk CDD Long', plat:'B 2345 PQR', driver:'Fajar Nugroho',  km:'63.780', service:'5 Mar',  status:'Aktif' },
  { kode:'TRK-07', tipe:'Truk Fuso',     plat:'B 6789 STU', driver:'Galih Santoso',  km:'71.200', service:'28 Feb', status:'Aktif' },
  { kode:'TRK-08', tipe:'Truk Fuso',     plat:'B 0123 VWX', driver:'Irvan Maulana',  km:'44.560', service:'12 Mar', status:'Aktif' },
  { kode:'TRK-09', tipe:'Truk Tronton',  plat:'B 4567 YZA', driver:'-',             km:'88.900', service:'1 Mar',  status:'Maintenance' },
  { kode:'TRK-10', tipe:'Truk Tronton',  plat:'B 8901 BCD', driver:'Hendra Wijaya',  km:'34.200', service:'22 Mar', status:'Maintenance' },
  { kode:'TRK-11', tipe:'Truk Engkel',   plat:'B 2468 EFG', driver:'-',             km:'21.100', service:'30 Mar', status:'Standby' },
  { kode:'TRK-12', tipe:'Truk CDD',      plat:'B 1357 HIJ', driver:'-',             km:'15.400', service:'1 Apr',  status:'Reserve' },
]

const STATUS_COLOR: Record<string,string> = {
  'Aktif':       ACCENT,
  'Maintenance': 'oklch(0.52 0.19 10)',
  'Standby':     'oklch(0.52 0.15 220)',
  'Reserve':     'oklch(0.55 0.15 250)',
}

const COLS = [
  { label:'Kode',          w:'80px' },
  { label:'Tipe',          w:'130px' },
  { label:'Plat Nomor',    w:'120px' },
  { label:'Driver',        w:'160px' },
  { label:'KM Tempuh',     w:'110px' },
  { label:'Last Service',  w:'110px' },
  { label:'Status',        w:'120px' },
  { label:'Aksi',          w:'80px' },
]
const gridCols = COLS.map(c => c.w).join(' ')

export default function Armada() {
  const [q, setQ] = useState('')
  const rows = DATA.filter(r => [r.kode, r.tipe, r.plat, r.driver, r.status].some(v => v.toLowerCase().includes(q.toLowerCase())))

  const summary = [
    { label:'Total Armada',  value:12, color:'var(--text-1)' },
    { label:'Aktif',         value:DATA.filter(d=>d.status==='Aktif').length,       color:ACCENT },
    { label:'Maintenance',   value:DATA.filter(d=>d.status==='Maintenance').length,  color:'oklch(0.52 0.19 10)' },
    { label:'Standby/Reserve',value:DATA.filter(d=>['Standby','Reserve'].includes(d.status)).length, color:'oklch(0.55 0.15 250)' },
  ]

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', gap:12 }}>
        {summary.map(s => (
          <div key={s.label} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:'12px 18px', display:'flex', alignItems:'baseline', gap:10 }}>
            <span style={{ fontFamily:'"Poppins",sans-serif', fontSize:24, fontWeight:400, color:s.color }}>{s.value}</span>
            <span style={{ fontSize:12, color:'var(--text-3)' }}>{s.label}</span>
          </div>
        ))}
        <div style={{ flex:1 }}/>
        <button style={{ height:38, padding:'0 16px', background:ACCENT, color:'#fff', border:0, borderRadius:8, fontSize:13, fontWeight:600, fontFamily:'inherit', cursor:'pointer', alignSelf:'center' }}>
          + Tambah Kendaraan
        </button>
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, padding:'0 12px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:8, height:38, flex:1, maxWidth:360 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari kendaraan, plat, driver…" style={{ flex:1, border:0, outline:'none', background:'transparent', fontFamily:'inherit', fontSize:13, color:'var(--text-1)' }}/>
        </div>
      </div>

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, overflow:'hidden' }}>
        <div style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'12px 20px', background:'var(--bg-2)', borderBottom:'1px solid var(--border)' }}>
          {COLS.map(c => <span key={c.label} style={{ fontSize:11, fontWeight:600, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:0.8 }}>{c.label}</span>)}
        </div>
        {rows.map((row, i) => (
          <div key={row.kode} style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'12px 20px', borderBottom:i < rows.length-1 ? '1px solid var(--border)' : 'none', alignItems:'center' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <span style={{ fontSize:12, fontFamily:'ui-monospace,monospace', color:ACCENT, fontWeight:600 }}>{row.kode}</span>
            <span style={{ fontSize:13, color:'var(--text-1)', fontWeight:500 }}>{row.tipe}</span>
            <span style={{ fontSize:12, fontFamily:'ui-monospace,monospace', color:'var(--text-2)', fontWeight:600 }}>{row.plat}</span>
            <span style={{ fontSize:12.5, color:row.driver==='-'?'var(--text-3)':'var(--text-2)' }}>{row.driver}</span>
            <span style={{ fontSize:12, fontFamily:'ui-monospace,monospace', color:'var(--text-2)' }}>{parseInt(row.km).toLocaleString('id-ID')} km</span>
            <span style={{ fontSize:11.5, fontFamily:'ui-monospace,monospace', color:'var(--text-3)' }}>{row.service}</span>
            <Tag color={STATUS_COLOR[row.status] ?? 'oklch(0.55 0.15 250)'}>{row.status}</Tag>
            <button style={{ height:28, padding:'0 10px', border:'1px solid var(--border)', borderRadius:6, background:'transparent', fontSize:11.5, color:'var(--text-2)', fontFamily:'inherit', cursor:'pointer' }}>Detail</button>
          </div>
        ))}
      </div>
    </div>
  )
}
