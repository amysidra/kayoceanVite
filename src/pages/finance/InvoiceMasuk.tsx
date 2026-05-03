import { useState } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.52 0.15 220)'

const DATA = [
  { no:'VINV-047', vendor:'PT Pelabuhan Indo',    so:'SO-2024-047', amount:'Rp 5.500.000',  terbit:'30 Apr', jatuh:'14 Mei', status:'Belum Bayar' },
  { no:'VINV-046', vendor:'CV Agen Cargo Jaya',   so:'SO-2024-046', amount:'Rp 3.200.000',  terbit:'30 Apr', jatuh:'14 Mei', status:'Belum Bayar' },
  { no:'VINV-045', vendor:'PT Forwarder Nusa',    so:'SO-2024-045', amount:'Rp 7.800.000',  terbit:'29 Apr', jatuh:'13 Mei', status:'Sudah Bayar' },
  { no:'VINV-044', vendor:'CV Trans Logistik',    so:'SO-2024-044', amount:'Rp 4.100.000',  terbit:'29 Apr', jatuh:'13 Mei', status:'Sudah Bayar' },
  { no:'VINV-043', vendor:'PT Pelabuhan Indo',    so:'SO-2024-043', amount:'Rp 2.800.000',  terbit:'28 Apr', jatuh:'12 Mei', status:'Overdue' },
  { no:'VINV-042', vendor:'PT Bongkar Muat',      so:'SO-2024-042', amount:'Rp 6.300.000',  terbit:'28 Apr', jatuh:'12 Mei', status:'Belum Bayar' },
  { no:'VINV-040', vendor:'CV Agen Cargo Jaya',   so:'SO-2024-040', amount:'Rp 8.900.000',  terbit:'27 Apr', jatuh:'11 Mei', status:'Belum Bayar' },
  { no:'VINV-038', vendor:'PT Forwarder Nusa',    so:'SO-2024-038', amount:'Rp 2.400.000',  terbit:'25 Apr', jatuh:'09 Mei', status:'Sudah Bayar' },
  { no:'VINV-037', vendor:'CV Trans Logistik',    so:'SO-2024-037', amount:'Rp 5.100.000',  terbit:'24 Apr', jatuh:'08 Mei', status:'Sudah Bayar' },
  { no:'VINV-036', vendor:'PT Bongkar Muat',      so:'SO-2024-036', amount:'Rp 3.700.000',  terbit:'23 Apr', jatuh:'07 Mei', status:'Overdue' },
]

const STATUS_COLOR: Record<string,string> = {
  'Sudah Bayar': 'oklch(0.5 0.16 145)',
  'Belum Bayar': ACCENT,
  'Overdue':     'oklch(0.52 0.19 10)',
}

const COLS = [
  { label:'No Invoice',   w:'130px' },
  { label:'Vendor',       w:'1fr' },
  { label:'SO Ref',       w:'120px' },
  { label:'Jumlah',       w:'150px' },
  { label:'Terbit',       w:'80px' },
  { label:'Jatuh Tempo',  w:'100px' },
  { label:'Status',       w:'120px' },
  { label:'Aksi',         w:'80px' },
]
const gridCols = COLS.map(c => c.w).join(' ')

export default function InvoiceMasuk() {
  const [q, setQ] = useState('')
  const rows = DATA.filter(r => [r.no, r.vendor, r.so, r.status].some(v => v.toLowerCase().includes(q.toLowerCase())))

  const totalBelumBayar = DATA.filter(d => d.status !== 'Sudah Bayar').reduce((s,d) => s + parseInt(d.amount.replace(/[^0-9]/g,'')), 0)

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', gap:12 }}>
        {[
          { label:'Total Invoice',  value:DATA.length,                                           color:'var(--text-1)' },
          { label:'Belum Dibayar',  value:DATA.filter(d=>d.status==='Belum Bayar').length,       color:ACCENT },
          { label:'Overdue',        value:DATA.filter(d=>d.status==='Overdue').length,           color:'oklch(0.52 0.19 10)' },
          { label:'Total Hutang',   value:'Rp '+Math.round(totalBelumBayar/1000000)+' jt',      color:'oklch(0.52 0.19 50)' },
        ].map(s => (
          <div key={s.label} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:'12px 18px' }}>
            <div style={{ fontSize:11, color:'var(--text-3)', marginBottom:4 }}>{s.label}</div>
            <div style={{ fontFamily:'"Poppins",sans-serif', fontSize:22, fontWeight:400, color:s.color }}>{s.value}</div>
          </div>
        ))}
        <div style={{ flex:1 }}/>
        <button style={{ height:38, padding:'0 16px', background:ACCENT, color:'#fff', border:0, borderRadius:8, fontSize:13, fontWeight:600, fontFamily:'inherit', cursor:'pointer', alignSelf:'center' }}>
          + Catat Invoice
        </button>
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, padding:'0 12px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:8, height:38, flex:1, maxWidth:360 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari invoice, vendor…" style={{ flex:1, border:0, outline:'none', background:'transparent', fontFamily:'inherit', fontSize:13, color:'var(--text-1)' }}/>
        </div>
        <div style={{ flex:1 }}/>
        <span style={{ fontSize:12, color:'var(--text-3)' }}>{rows.length} invoice</span>
      </div>

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, overflow:'hidden' }}>
        <div style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'12px 20px', background:'var(--bg-2)', borderBottom:'1px solid var(--border)' }}>
          {COLS.map(c => <span key={c.label} style={{ fontSize:11, fontWeight:600, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:0.8 }}>{c.label}</span>)}
        </div>
        {rows.map((row, i) => (
          <div key={row.no} style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'12px 20px', borderBottom:i < rows.length-1 ? '1px solid var(--border)' : 'none', alignItems:'center' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <span style={{ fontSize:11.5, fontFamily:'ui-monospace,monospace', color:ACCENT, fontWeight:600 }}>{row.no}</span>
            <span style={{ fontSize:13, color:'var(--text-1)', fontWeight:500 }}>{row.vendor}</span>
            <span style={{ fontSize:12, fontFamily:'ui-monospace,monospace', color:'var(--text-2)' }}>{row.so}</span>
            <span style={{ fontSize:13, fontFamily:'ui-monospace,monospace', color:'var(--text-1)', fontWeight:500 }}>{row.amount}</span>
            <span style={{ fontSize:11.5, fontFamily:'ui-monospace,monospace', color:'var(--text-3)' }}>{row.terbit}</span>
            <span style={{ fontSize:11.5, fontFamily:'ui-monospace,monospace', color:row.status==='Overdue'?'oklch(0.52 0.19 10)':'var(--text-3)' }}>{row.jatuh}</span>
            <Tag color={STATUS_COLOR[row.status] ?? 'oklch(0.55 0.15 250)'}>{row.status}</Tag>
            <button style={{ height:28, padding:'0 10px', border:'1px solid var(--border)', borderRadius:6, background:'transparent', fontSize:11.5, color:'var(--text-2)', fontFamily:'inherit', cursor:'pointer' }}>Bayar</button>
          </div>
        ))}
      </div>
    </div>
  )
}
