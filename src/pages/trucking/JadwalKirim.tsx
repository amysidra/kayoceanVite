import { useState } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.50 0.17 155)'

const DATA = [
  { do:'DO-093', driver:'Eko Wibowo',    truck:'B 7890 MNO', muat:'Jakarta',    tujuan:'Depok',      komoditi:'Sembako 18 ton',     jam:'13:00', status:'Menunggu',  tgl:'3 Mei' },
  { do:'DO-092', driver:'Bima Saputra',  truck:'B 3456 JKL', muat:'Jakarta',    tujuan:'Tangerang',  komoditi:'Furniture 12 ton',    jam:'11:00', status:'Menunggu',  tgl:'3 Mei' },
  { do:'DO-091', driver:'Rudi Hartono',  truck:'B 9012 GHI', muat:'Jakarta',    tujuan:'Karawang',   komoditi:'Tekstil 15 ton',      jam:'09:00', status:'Berangkat', tgl:'3 Mei' },
  { do:'DO-090', driver:'Doni Prasetyo', truck:'B 5678 DEF', muat:'Jakarta',    tujuan:'Cikarang',   komoditi:'Elektronik 8 ton',    jam:'08:30', status:'Berangkat', tgl:'3 Mei' },
  { do:'DO-089', driver:'Hendra Wijaya', truck:'B 1234 ABC', muat:'Jakarta',    tujuan:'Bekasi',     komoditi:'Semen 20 ton',        jam:'07:00', status:'Selesai',   tgl:'3 Mei' },
  { do:'DO-088', driver:'Eko Wibowo',    truck:'B 7890 MNO', muat:'Bekasi',     tujuan:'Surabaya',   komoditi:'Onderdil 5 ton',      jam:'06:00', status:'Selesai',   tgl:'2 Mei' },
  { do:'DO-087', driver:'Bima Saputra',  truck:'B 3456 JKL', muat:'Bandung',    tujuan:'Semarang',   komoditi:'Keramik 18 ton',      jam:'07:30', status:'Selesai',   tgl:'2 Mei' },
  { do:'DO-086', driver:'Rudi Hartono',  truck:'B 9012 GHI', muat:'Surabaya',   tujuan:'Malang',     komoditi:'Bahan Bangunan 22 ton',jam:'08:00', status:'Selesai',  tgl:'2 Mei' },
]

const STATUS_COLOR: Record<string,string> = {
  'Selesai':  'oklch(0.5 0.16 145)',
  'Berangkat': ACCENT,
  'Menunggu': 'oklch(0.52 0.19 50)',
  'Cancel':   'oklch(0.52 0.19 10)',
}

const COLS = [
  { label:'No DO',      w:'90px' },
  { label:'Driver',     w:'140px' },
  { label:'Kendaraan',  w:'110px' },
  { label:'Muat',       w:'100px' },
  { label:'Tujuan',     w:'110px' },
  { label:'Komoditi',   w:'1fr' },
  { label:'Jam',        w:'60px' },
  { label:'Tanggal',    w:'70px' },
  { label:'Status',     w:'100px' },
]
const gridCols = COLS.map(c => c.w).join(' ')

export default function JadwalKirim() {
  const [q, setQ] = useState('')
  const rows = DATA.filter(r => [r.do, r.driver, r.truck, r.tujuan, r.status].some(v => v.toLowerCase().includes(q.toLowerCase())))

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, padding:'0 12px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:8, height:38, flex:1, maxWidth:360 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari DO, driver, tujuan…" style={{ flex:1, border:0, outline:'none', background:'transparent', fontFamily:'inherit', fontSize:13, color:'var(--text-1)' }}/>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          {['Semua','Menunggu','Berangkat','Selesai'].map(s => (
            <button key={s} style={{ padding:'6px 12px', border:'1px solid var(--border)', borderRadius:6, background:'var(--surface)', color:'var(--text-2)', fontSize:12, fontFamily:'inherit', cursor:'pointer' }}>{s}</button>
          ))}
        </div>
        <div style={{ flex:1 }}/>
        <button style={{ height:38, padding:'0 16px', background:ACCENT, color:'#fff', border:0, borderRadius:8, fontSize:13, fontWeight:600, fontFamily:'inherit', cursor:'pointer' }}>
          + Tambah DO
        </button>
      </div>

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, overflow:'hidden' }}>
        <div style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'12px 20px', background:'var(--bg-2)', borderBottom:'1px solid var(--border)' }}>
          {COLS.map(c => <span key={c.label} style={{ fontSize:11, fontWeight:600, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:0.8 }}>{c.label}</span>)}
        </div>
        {rows.map((row, i) => (
          <div key={row.do} style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'12px 20px', borderBottom:i < rows.length-1 ? '1px solid var(--border)' : 'none', alignItems:'center' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <span style={{ fontSize:12, fontFamily:'ui-monospace,monospace', color:ACCENT, fontWeight:600 }}>{row.do}</span>
            <span style={{ fontSize:13, color:'var(--text-1)', fontWeight:500 }}>{row.driver}</span>
            <span style={{ fontSize:12, fontFamily:'ui-monospace,monospace', color:'var(--text-2)' }}>{row.truck}</span>
            <span style={{ fontSize:12, color:'var(--text-3)' }}>{row.muat}</span>
            <span style={{ fontSize:12.5, color:'var(--text-2)', fontWeight:500 }}>{row.tujuan}</span>
            <span style={{ fontSize:12, color:'var(--text-3)' }}>{row.komoditi}</span>
            <span style={{ fontSize:12, fontFamily:'ui-monospace,monospace', color:'var(--text-2)' }}>{row.jam}</span>
            <span style={{ fontSize:11.5, fontFamily:'ui-monospace,monospace', color:'var(--text-3)' }}>{row.tgl}</span>
            <Tag color={STATUS_COLOR[row.status] ?? 'oklch(0.55 0.15 250)'}>{row.status}</Tag>
          </div>
        ))}
      </div>
    </div>
  )
}
