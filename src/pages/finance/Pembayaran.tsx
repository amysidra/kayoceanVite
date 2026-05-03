import { useState } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.52 0.15 220)'

const DATA = [
  { id:'PAY-2024-035', ref:'INV-2024-045', pihak:'PT Maju Bersama',    amount:'Rp 15.750.000', tgl:'2 Mei',  metode:'Transfer BCA',   tipe:'Masuk',  status:'Sukses' },
  { id:'PAY-2024-034', ref:'INV-2024-044', pihak:'PT Lautan Mas',      amount:'Rp 9.800.000',  tgl:'2 Mei',  metode:'Transfer BCA',   tipe:'Masuk',  status:'Sukses' },
  { id:'PAY-2024-033', ref:'VINV-045',     pihak:'PT Forwarder Nusa',   amount:'Rp 7.800.000',  tgl:'1 Mei',  metode:'Transfer BNI',   tipe:'Keluar', status:'Sukses' },
  { id:'PAY-2024-032', ref:'VINV-044',     pihak:'CV Trans Logistik',   amount:'Rp 4.100.000',  tgl:'1 Mei',  metode:'Transfer BNI',   tipe:'Keluar', status:'Sukses' },
  { id:'PAY-2024-031', ref:'INV-2024-038', pihak:'CV Prima Express',   amount:'Rp 5.900.000',  tgl:'30 Apr', metode:'Transfer BRI',   tipe:'Masuk',  status:'Sukses' },
  { id:'PAY-2024-030', ref:'INV-2024-037', pihak:'PT Samudra Nusa',    amount:'Rp 13.100.000', tgl:'30 Apr', metode:'Giro BCA',        tipe:'Masuk',  status:'Sukses' },
  { id:'PAY-2024-029', ref:'VINV-038',     pihak:'PT Forwarder Nusa',   amount:'Rp 2.400.000',  tgl:'29 Apr', metode:'Transfer BNI',   tipe:'Keluar', status:'Sukses' },
  { id:'PAY-2024-028', ref:'VINV-037',     pihak:'CV Trans Logistik',   amount:'Rp 5.100.000',  tgl:'29 Apr', metode:'Transfer BNI',   tipe:'Keluar', status:'Sukses' },
  { id:'PAY-2024-027', ref:'INV-2024-036', pihak:'CV Global Cargo',    amount:'Rp 7.400.000',  tgl:'28 Apr', metode:'Transfer Mandiri',tipe:'Masuk',  status:'Pending' },
  { id:'PAY-2024-026', ref:'INV-2024-043', pihak:'CV Tirta Jaya',      amount:'Rp 6.300.000',  tgl:'28 Apr', metode:'Transfer BCA',   tipe:'Masuk',  status:'Pending' },
]

const STATUS_COLOR: Record<string,string> = {
  'Sukses':  'oklch(0.5 0.16 145)',
  'Pending': 'oklch(0.52 0.19 50)',
  'Gagal':   'oklch(0.52 0.19 10)',
}
const TIPE_COLOR: Record<string,string> = {
  'Masuk':  'oklch(0.5 0.16 145)',
  'Keluar': 'oklch(0.52 0.19 10)',
}

const COLS = [
  { label:'ID Payment',   w:'140px' },
  { label:'Ref Invoice',  w:'160px' },
  { label:'Pihak',        w:'1fr' },
  { label:'Jumlah',       w:'160px' },
  { label:'Tanggal',      w:'80px' },
  { label:'Metode',       w:'150px' },
  { label:'Tipe',         w:'80px' },
  { label:'Status',       w:'100px' },
]
const gridCols = COLS.map(c => c.w).join(' ')

export default function Pembayaran() {
  const [q, setQ] = useState('')
  const rows = DATA.filter(r => [r.id, r.ref, r.pihak, r.tipe, r.status].some(v => v.toLowerCase().includes(q.toLowerCase())))

  const totalMasuk  = DATA.filter(d=>d.tipe==='Masuk' && d.status==='Sukses').reduce((s,d)=>s+parseInt(d.amount.replace(/[^0-9]/g,'')),0)
  const totalKeluar = DATA.filter(d=>d.tipe==='Keluar'&& d.status==='Sukses').reduce((s,d)=>s+parseInt(d.amount.replace(/[^0-9]/g,'')),0)

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', gap:12 }}>
        {[
          { label:'Total Transaksi', value:DATA.length,                                            color:'var(--text-1)' },
          { label:'Cash In',        value:'Rp '+Math.round(totalMasuk/1000000)+' jt',             color:'oklch(0.5 0.16 145)' },
          { label:'Cash Out',       value:'Rp '+Math.round(totalKeluar/1000000)+' jt',            color:'oklch(0.52 0.19 10)' },
          { label:'Net',            value:'Rp '+Math.round((totalMasuk-totalKeluar)/1000000)+' jt',color:ACCENT },
        ].map(s => (
          <div key={s.label} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:'12px 18px' }}>
            <div style={{ fontSize:11, color:'var(--text-3)', marginBottom:4 }}>{s.label}</div>
            <div style={{ fontFamily:'"Poppins",sans-serif', fontSize:22, fontWeight:400, color:s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, padding:'0 12px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:8, height:38, flex:1, maxWidth:360 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari payment, pihak…" style={{ flex:1, border:0, outline:'none', background:'transparent', fontFamily:'inherit', fontSize:13, color:'var(--text-1)' }}/>
        </div>
        <div style={{ flex:1 }}/>
        <span style={{ fontSize:12, color:'var(--text-3)' }}>{rows.length} transaksi</span>
      </div>

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, overflow:'hidden' }}>
        <div style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'12px 20px', background:'var(--bg-2)', borderBottom:'1px solid var(--border)' }}>
          {COLS.map(c => <span key={c.label} style={{ fontSize:11, fontWeight:600, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:0.8 }}>{c.label}</span>)}
        </div>
        {rows.map((row, i) => (
          <div key={row.id} style={{ display:'grid', gridTemplateColumns:gridCols, gap:'8px 16px', padding:'12px 20px', borderBottom:i < rows.length-1 ? '1px solid var(--border)' : 'none', alignItems:'center' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <span style={{ fontSize:11.5, fontFamily:'ui-monospace,monospace', color:ACCENT, fontWeight:600 }}>{row.id}</span>
            <span style={{ fontSize:12, fontFamily:'ui-monospace,monospace', color:'var(--text-2)' }}>{row.ref}</span>
            <span style={{ fontSize:13, color:'var(--text-1)', fontWeight:500 }}>{row.pihak}</span>
            <span style={{ fontSize:13, fontFamily:'ui-monospace,monospace', color:'var(--text-1)', fontWeight:500 }}>{row.amount}</span>
            <span style={{ fontSize:11.5, fontFamily:'ui-monospace,monospace', color:'var(--text-3)' }}>{row.tgl}</span>
            <span style={{ fontSize:12, color:'var(--text-2)' }}>{row.metode}</span>
            <Tag color={TIPE_COLOR[row.tipe] ?? ACCENT}>{row.tipe}</Tag>
            <Tag color={STATUS_COLOR[row.status] ?? 'oklch(0.55 0.15 250)'}>{row.status}</Tag>
          </div>
        ))}
      </div>
    </div>
  )
}
