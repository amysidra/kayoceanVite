import { useState } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.50 0.17 155)'

const DATA = [
  { kode:'DRV-001', nama:'Hendra Wijaya',  sim:'B / 15 Des 2026', hp:'0812-3456-7890', trips:18, status:'Aktif' },
  { kode:'DRV-002', nama:'Doni Prasetyo',  sim:'B / 22 Jun 2027', hp:'0813-4567-8901', trips:15, status:'Aktif' },
  { kode:'DRV-003', nama:'Rudi Hartono',   sim:'B / 8 Nov 2025',  hp:'0814-5678-9012', trips:14, status:'Aktif' },
  { kode:'DRV-004', nama:'Bima Saputra',   sim:'B / 3 Mar 2027',  hp:'0815-6789-0123', trips:13, status:'Aktif' },
  { kode:'DRV-005', nama:'Eko Wibowo',     sim:'B / 19 Sep 2026', hp:'0816-7890-1234', trips:9,  status:'Aktif' },
  { kode:'DRV-006', nama:'Fajar Nugroho',  sim:'B / 2 Jan 2026',  hp:'0817-8901-2345', trips:8,  status:'Aktif' },
  { kode:'DRV-007', nama:'Galih Santoso',  sim:'B / 28 Jul 2027', hp:'0818-9012-3456', trips:7,  status:'Aktif' },
  { kode:'DRV-008', nama:'Irvan Maulana',  sim:'B / 11 Apr 2026', hp:'0819-0123-4567', trips:6,  status:'Aktif' },
  { kode:'DRV-009', nama:'Joko Widodo',    sim:'B / 5 Oct 2025',  hp:'0820-1234-5678', trips:0,  status:'Nonaktif' },
  { kode:'DRV-010', nama:'Krisna Bayu',    sim:'B / 30 Aug 2026', hp:'0821-2345-6789', trips:0,  status:'Cuti' },
]

const STATUS_COLOR: Record<string,string> = {
  'Aktif':    ACCENT,
  'Nonaktif': 'oklch(0.52 0.19 10)',
  'Cuti':     'oklch(0.52 0.19 50)',
}

const COLS = [
  { label:'Kode',     w:'80px' },
  { label:'Nama',     w:'160px' },
  { label:'SIM',      w:'160px' },
  { label:'No HP',    w:'150px' },
  { label:'Trips Apr',w:'100px' },
  { label:'Status',   w:'100px' },
  { label:'Aksi',     w:'80px' },
]
const gridCols = COLS.map(c => c.w).join(' ')

export default function Driver() {
  const [q, setQ] = useState('')
  const rows = DATA.filter(r => [r.kode, r.nama, r.status].some(v => v.toLowerCase().includes(q.toLowerCase())))

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, padding:'0 12px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:8, height:38, flex:1, maxWidth:360 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari nama, kode driver…" style={{ flex:1, border:0, outline:'none', background:'transparent', fontFamily:'inherit', fontSize:13, color:'var(--text-1)' }}/>
        </div>
        <div style={{ flex:1 }}/>
        <button style={{ height:38, padding:'0 16px', background:ACCENT, color:'#fff', border:0, borderRadius:8, fontSize:13, fontWeight:600, fontFamily:'inherit', cursor:'pointer' }}>
          + Tambah Driver
        </button>
        <span style={{ fontSize:12, color:'var(--text-3)' }}>{rows.length} driver</span>
      </div>

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, overflow:'hidden' }}>
        <div style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'12px 20px', background:'var(--bg-2)', borderBottom:'1px solid var(--border)' }}>
          {COLS.map(c => <span key={c.label} style={{ fontSize:11, fontWeight:600, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:0.8 }}>{c.label}</span>)}
        </div>
        {rows.map((row, i) => (
          <div key={row.kode} style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'13px 20px', borderBottom:i < rows.length-1 ? '1px solid var(--border)' : 'none', alignItems:'center' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <span style={{ fontSize:12, fontFamily:'ui-monospace,monospace', color:ACCENT, fontWeight:600 }}>{row.kode}</span>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ width:30, height:30, borderRadius:15, background:`linear-gradient(135deg,${ACCENT},oklch(0.40 0.18 170))`, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:700, flexShrink:0 }}>
                {row.nama.split(' ').map(n=>n[0]).join('').slice(0,2)}
              </div>
              <span style={{ fontSize:13, color:'var(--text-1)', fontWeight:500 }}>{row.nama}</span>
            </div>
            <span style={{ fontSize:12, color:'var(--text-2)', fontFamily:'ui-monospace,monospace' }}>{row.sim}</span>
            <span style={{ fontSize:12, color:'var(--text-2)', fontFamily:'ui-monospace,monospace' }}>{row.hp}</span>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <span style={{ fontSize:14, fontWeight:600, color:row.trips>0?ACCENT:'var(--text-3)', fontFamily:'"Poppins",sans-serif' }}>{row.trips}</span>
              <span style={{ fontSize:11, color:'var(--text-3)' }}>trip</span>
            </div>
            <Tag color={STATUS_COLOR[row.status] ?? 'oklch(0.55 0.15 250)'}>{row.status}</Tag>
            <button style={{ height:28, padding:'0 10px', border:'1px solid var(--border)', borderRadius:6, background:'transparent', fontSize:11.5, color:'var(--text-2)', fontFamily:'inherit', cursor:'pointer' }}>Detail</button>
          </div>
        ))}
      </div>
    </div>
  )
}
