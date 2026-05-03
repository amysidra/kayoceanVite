import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.52 0.15 220)'

const LAPORAN = [
  { bulan:'April 2025', revenue:'Rp 847 jt', biaya:'Rp 523 jt', profit:'Rp 324 jt', margin:'38%', status:'Final' },
  { bulan:'Maret 2025', revenue:'Rp 823 jt', biaya:'Rp 512 jt', profit:'Rp 311 jt', margin:'38%', status:'Final' },
  { bulan:'Februari 2025', revenue:'Rp 801 jt', biaya:'Rp 503 jt', profit:'Rp 298 jt', margin:'37%', status:'Final' },
  { bulan:'Januari 2025', revenue:'Rp 695 jt', biaya:'Rp 431 jt', profit:'Rp 264 jt', margin:'38%', status:'Final' },
  { bulan:'Desember 2024', revenue:'Rp 768 jt', biaya:'Rp 487 jt', profit:'Rp 281 jt', margin:'37%', status:'Final' },
  { bulan:'November 2024', revenue:'Rp 712 jt', biaya:'Rp 448 jt', profit:'Rp 264 jt', margin:'37%', status:'Final' },
]

const REPORTS = [
  { icon:'📊', title:'Laporan Laba Rugi',        desc:'P&L bulanan — revenue, biaya, gross profit',     status:'Tersedia' },
  { icon:'📋', title:'Laporan Arus Kas',          desc:'Cash flow — cash in, cash out, net per bulan',   status:'Tersedia' },
  { icon:'📄', title:'Laporan Piutang (AR)',       desc:'Aging AR — outstanding per customer per umur',   status:'Tersedia' },
  { icon:'📑', title:'Laporan Hutang (AP)',        desc:'Outstanding AP — vendor belum dibayar',          status:'Tersedia' },
  { icon:'📈', title:'Laporan Revenue per Customer',desc:'Ranking customer berdasarkan revenue',         status:'Tersedia' },
  { icon:'📉', title:'Laporan Biaya per Vendor',  desc:'Breakdown biaya per vendor / kategori',          status:'Tersedia' },
]

export default function Laporan() {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12 }}>
        {REPORTS.map(r => (
          <div key={r.title} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, padding:20, display:'flex', flexDirection:'column', gap:12, cursor:'pointer', transition:'border-color 0.15s, box-shadow 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = ACCENT; e.currentTarget.style.boxShadow = `0 0 0 3px color-mix(in oklch,${ACCENT} 12%,transparent)` }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none' }}>
            <div style={{ fontSize:28 }}>{r.icon}</div>
            <div>
              <div style={{ fontSize:13.5, fontWeight:600, color:'var(--text-1)', marginBottom:4 }}>{r.title}</div>
              <div style={{ fontSize:12, color:'var(--text-3)', lineHeight:1.5 }}>{r.desc}</div>
            </div>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:'auto' }}>
              <Tag color="oklch(0.5 0.16 145)">{r.status}</Tag>
              <button style={{ height:30, padding:'0 12px', background:ACCENT, color:'#fff', border:0, borderRadius:6, fontSize:12, fontWeight:600, fontFamily:'inherit', cursor:'pointer' }}>
                Download
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, overflow:'hidden' }}>
        <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div>
            <div style={{ fontSize:13.5, fontWeight:600, color:'var(--text-1)' }}>Ringkasan Bulanan</div>
            <div style={{ fontSize:11.5, color:'var(--text-3)', marginTop:2 }}>6 bulan terakhir</div>
          </div>
          <button style={{ height:34, padding:'0 14px', background:'var(--bg-2)', border:'1px solid var(--border)', borderRadius:7, fontSize:12.5, fontWeight:500, color:'var(--text-2)', fontFamily:'inherit', cursor:'pointer' }}>
            Export Excel
          </button>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'160px 1fr 1fr 1fr 80px 100px', gap:'8px 16px', padding:'12px 20px', background:'var(--bg-2)', borderBottom:'1px solid var(--border)' }}>
          {['Periode','Revenue','Biaya Vendor','Gross Profit','Margin','Status'].map(h => (
            <span key={h} style={{ fontSize:11, fontWeight:600, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:0.8 }}>{h}</span>
          ))}
        </div>
        {LAPORAN.map((row, i) => (
          <div key={row.bulan} style={{ display:'grid', gridTemplateColumns:'160px 1fr 1fr 1fr 80px 100px', gap:'8px 16px', padding:'13px 20px', borderBottom:i < LAPORAN.length-1 ? '1px solid var(--border)' : 'none', alignItems:'center' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <span style={{ fontSize:13, fontWeight:500, color:'var(--text-1)' }}>{row.bulan}</span>
            <span style={{ fontSize:13, fontFamily:'ui-monospace,monospace', color:ACCENT, fontWeight:600 }}>{row.revenue}</span>
            <span style={{ fontSize:13, fontFamily:'ui-monospace,monospace', color:'oklch(0.52 0.19 50)', fontWeight:500 }}>{row.biaya}</span>
            <span style={{ fontSize:13, fontFamily:'ui-monospace,monospace', color:'oklch(0.5 0.16 145)', fontWeight:600 }}>{row.profit}</span>
            <span style={{ fontSize:13, fontFamily:'ui-monospace,monospace', color:'var(--text-2)', fontWeight:500 }}>{row.margin}</span>
            <Tag color="oklch(0.5 0.16 145)">{row.status}</Tag>
          </div>
        ))}
      </div>
    </div>
  )
}
