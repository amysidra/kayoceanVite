import { useState } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.52 0.19 10)'

const DATA = [
  { so:'SO-2024-047', customer:'PT Samudera Berkat',  rute:'Surabaya → Singapore', incoterm:'FOB', qty:'3×20ft',   nilai:'Rp 12.500.000', status:'Dokumen Proses', tgl:'30 Apr' },
  { so:'SO-2024-046', customer:'CV Nusantara Trans',  rute:'Jakarta → Bandung',    incoterm:'DDP', qty:'2 Truk',   nilai:'Rp 8.200.000',  status:'Invoice Dikirim', tgl:'30 Apr' },
  { so:'SO-2024-045', customer:'PT Maju Bersama',     rute:'Semarang → Batam',     incoterm:'CIF', qty:'1×40ft',   nilai:'Rp 15.750.000', status:'Selesai',         tgl:'29 Apr' },
  { so:'SO-2024-044', customer:'PT Lautan Mas',       rute:'Balikpapan → Surabaya',incoterm:'FOB', qty:'18 ton',   nilai:'Rp 9.800.000',  status:'Selesai',         tgl:'29 Apr' },
  { so:'SO-2024-043', customer:'CV Tirta Jaya',       rute:'Medan → Pekanbaru',    incoterm:'EXW', qty:'1 Truk',   nilai:'Rp 6.300.000',  status:'Selesai',         tgl:'28 Apr' },
  { so:'SO-2024-042', customer:'PT Bumi Logistik',    rute:'Jakarta → Surabaya',   incoterm:'CIF', qty:'2×20ft',   nilai:'Rp 11.200.000', status:'In Progress',     tgl:'28 Apr' },
  { so:'SO-2024-041', customer:'CV Global Cargo',     rute:'Surabaya → Bali',      incoterm:'DDP', qty:'12 ton',   nilai:'Rp 7.400.000',  status:'Hold',            tgl:'27 Apr' },
  { so:'SO-2024-040', customer:'PT Indo Freight',     rute:'Jakarta → Medan',      incoterm:'FOB', qty:'1×40ft HC',nilai:'Rp 14.600.000', status:'Invoice Dikirim', tgl:'27 Apr' },
  { so:'SO-2024-039', customer:'PT Samudra Nusa',     rute:'Makassar → Jakarta',   incoterm:'CIF', qty:'22 ton',   nilai:'Rp 13.100.000', status:'In Progress',     tgl:'26 Apr' },
  { so:'SO-2024-038', customer:'CV Prima Express',    rute:'Bandung → Semarang',   incoterm:'EXW', qty:'3 Truk',   nilai:'Rp 5.900.000',  status:'Selesai',         tgl:'25 Apr' },
]
const STATUS_COLOR: Record<string,string> = {
  'Dokumen Proses': 'oklch(0.52 0.19 50)',
  'Invoice Dikirim':'oklch(0.52 0.15 220)',
  'Selesai':        'oklch(0.5 0.16 145)',
  'In Progress':    ACCENT,
  'Hold':           'oklch(0.55 0.15 250)',
}
const COLS = [
  { key:'so',       label:'No SO',     w:'120px' },
  { key:'customer', label:'Customer',  w:'1fr' },
  { key:'rute',     label:'Rute',      w:'1fr' },
  { key:'incoterm', label:'Incoterm',  w:'80px' },
  { key:'qty',      label:'Qty',       w:'90px' },
  { key:'nilai',    label:'Nilai',     w:'140px' },
  { key:'status',   label:'Status',    w:'150px' },
  { key:'tgl',      label:'Tanggal',   w:'70px' },
]
const gridCols = COLS.map(c => c.w).join(' ')

export default function ListSO() {
  const [q, setQ] = useState('')
  const rows = DATA.filter(r => [r.so, r.customer, r.rute, r.status].some(v => v.toLowerCase().includes(q.toLowerCase())))

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, padding:'0 12px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:8, height:38, flex:1, maxWidth:360 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari SO, customer, status…" style={{ flex:1, border:0, outline:'none', background:'transparent', fontFamily:'inherit', fontSize:13, color:'var(--text-1)' }}/>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          {['Semua','In Progress','Invoice Dikirim','Selesai','Hold'].map(s => (
            <button key={s} style={{ padding:'6px 12px', border:'1px solid var(--border)', borderRadius:6, background:'var(--surface)', color:'var(--text-2)', fontSize:12, fontFamily:'inherit', cursor:'pointer' }}>{s}</button>
          ))}
        </div>
        <div style={{ flex:1 }}/>
        <span style={{ fontSize:12, color:'var(--text-3)' }}>{rows.length} SO</span>
      </div>

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, overflow:'hidden' }}>
        <div style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'12px 20px', background:'var(--bg-2)', borderBottom:'1px solid var(--border)' }}>
          {COLS.map(c => <span key={c.key} style={{ fontSize:11, fontWeight:600, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:0.8 }}>{c.label}</span>)}
        </div>
        {rows.map((row, i) => (
          <div key={row.so} style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'12px 20px', borderBottom:i < rows.length-1 ? '1px solid var(--border)' : 'none', alignItems:'center', transition:'background 0.1s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <span style={{ fontSize:12, fontFamily:'ui-monospace,monospace', color:ACCENT, fontWeight:600 }}>{row.so}</span>
            <span style={{ fontSize:13, color:'var(--text-1)', fontWeight:500 }}>{row.customer}</span>
            <span style={{ fontSize:12, color:'var(--text-3)' }}>{row.rute}</span>
            <span style={{ fontSize:12, fontFamily:'ui-monospace,monospace', color:'var(--text-2)' }}>{row.incoterm}</span>
            <span style={{ fontSize:12, color:'var(--text-2)' }}>{row.qty}</span>
            <span style={{ fontSize:12.5, fontFamily:'ui-monospace,monospace', color:'var(--text-1)', fontWeight:500 }}>{row.nilai}</span>
            <Tag color={STATUS_COLOR[row.status] ?? 'oklch(0.55 0.15 250)'}>{row.status}</Tag>
            <span style={{ fontSize:11.5, color:'var(--text-3)', fontFamily:'ui-monospace,monospace' }}>{row.tgl}</span>
          </div>
        ))}
        {rows.length === 0 && (
          <div style={{ padding:'40px 20px', textAlign:'center', color:'var(--text-3)', fontSize:13 }}>Tidak ada data yang cocok dengan pencarian</div>
        )}
      </div>
    </div>
  )
}
