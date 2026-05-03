import { useState } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.52 0.19 10)'

const DATA = [
  { id:'KOM-025', customer:'PT Lautan Mas',       topik:'Keterlambatan Pengiriman',    tgl:'29 Apr', handler:'Budi Santoso', priority:'High',   status:'On Progress' },
  { id:'KOM-024', customer:'CV Tirta Jaya',       topik:'Kerusakan Barang',            tgl:'28 Apr', handler:'Rina Hartati', priority:'High',   status:'On Progress' },
  { id:'KOM-023', customer:'PT Samudera Berkat',  topik:'Dokumen Tidak Lengkap',       tgl:'27 Apr', handler:'Budi Santoso', priority:'Medium', status:'Selesai' },
  { id:'KOM-022', customer:'PT Bumi Logistik',    topik:'Salah Tujuan Pengiriman',     tgl:'26 Apr', handler:'Rina Hartati', priority:'High',   status:'Selesai' },
  { id:'KOM-021', customer:'CV Global Cargo',     topik:'Invoice Tidak Sesuai',        tgl:'25 Apr', handler:'Budi Santoso', priority:'Low',    status:'Selesai' },
  { id:'KOM-020', customer:'PT Indo Freight',     topik:'Keterlambatan Pengiriman',    tgl:'24 Apr', handler:'Rina Hartati', priority:'Medium', status:'Selesai' },
]

const STATUS_COLOR: Record<string,string> = {
  'On Progress': 'oklch(0.52 0.19 50)',
  'Selesai':     'oklch(0.5 0.16 145)',
  'Open':        ACCENT,
}
const PRIORITY_COLOR: Record<string,string> = {
  'High':   ACCENT,
  'Medium': 'oklch(0.52 0.19 50)',
  'Low':    'oklch(0.55 0.15 250)',
}

const COLS = [
  { label:'ID',        w:'90px' },
  { label:'Customer',  w:'1fr' },
  { label:'Topik',     w:'1fr' },
  { label:'Tanggal',   w:'80px' },
  { label:'Handler',   w:'130px' },
  { label:'Prioritas', w:'90px' },
  { label:'Status',    w:'120px' },
]
const gridCols = COLS.map(c => c.w).join(' ')

export default function Komplain() {
  const [q, setQ] = useState('')
  const rows = DATA.filter(r => [r.id, r.customer, r.topik, r.status].some(v => v.toLowerCase().includes(q.toLowerCase())))

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', gap:12 }}>
        <div style={{ display:'flex', gap:12, flex:1 }}>
          {[
            { label:'Total',       value:6,  color:'var(--text-1)' },
            { label:'On Progress', value:2,  color:'oklch(0.52 0.19 50)' },
            { label:'Selesai',     value:4,  color:'oklch(0.5 0.16 145)' },
            { label:'High Priority',value:2, color:ACCENT },
          ].map(s => (
            <div key={s.label} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:'12px 18px', display:'flex', alignItems:'baseline', gap:10 }}>
              <span style={{ fontFamily:'"Poppins",sans-serif', fontSize:24, fontWeight:400, color:s.color }}>{s.value}</span>
              <span style={{ fontSize:12, color:'var(--text-3)' }}>{s.label}</span>
            </div>
          ))}
        </div>
        <button style={{ height:38, padding:'0 16px', background:ACCENT, color:'#fff', border:0, borderRadius:8, fontSize:13, fontWeight:600, fontFamily:'inherit', cursor:'pointer', alignSelf:'center' }}>
          + Catat Komplain
        </button>
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, padding:'0 12px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:8, height:38, flex:1, maxWidth:360 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari komplain, customer…" style={{ flex:1, border:0, outline:'none', background:'transparent', fontFamily:'inherit', fontSize:13, color:'var(--text-1)' }}/>
        </div>
        <div style={{ flex:1 }}/>
        <span style={{ fontSize:12, color:'var(--text-3)' }}>{rows.length} komplain</span>
      </div>

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, overflow:'hidden' }}>
        <div style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'12px 20px', background:'var(--bg-2)', borderBottom:'1px solid var(--border)' }}>
          {COLS.map(c => <span key={c.label} style={{ fontSize:11, fontWeight:600, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:0.8 }}>{c.label}</span>)}
        </div>
        {rows.map((row, i) => (
          <div key={row.id} style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'13px 20px', borderBottom:i < rows.length-1 ? '1px solid var(--border)' : 'none', alignItems:'center' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <span style={{ fontSize:12, fontFamily:'ui-monospace,monospace', color:ACCENT, fontWeight:600 }}>{row.id}</span>
            <span style={{ fontSize:13, color:'var(--text-1)', fontWeight:500 }}>{row.customer}</span>
            <span style={{ fontSize:12.5, color:'var(--text-2)' }}>{row.topik}</span>
            <span style={{ fontSize:11.5, color:'var(--text-3)', fontFamily:'ui-monospace,monospace' }}>{row.tgl}</span>
            <span style={{ fontSize:12.5, color:'var(--text-2)' }}>{row.handler}</span>
            <Tag color={PRIORITY_COLOR[row.priority] ?? 'oklch(0.55 0.15 250)'}>{row.priority}</Tag>
            <Tag color={STATUS_COLOR[row.status] ?? 'oklch(0.55 0.15 250)'}>{row.status}</Tag>
          </div>
        ))}
      </div>
    </div>
  )
}
