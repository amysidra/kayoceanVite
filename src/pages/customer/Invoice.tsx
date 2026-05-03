import { useState } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.52 0.18 180)'

const DATA = [
  { no: 'INV-2024-047', so: 'SO-2024-047', perihal: 'Jasa Trucking JKT–SBY',      jumlah: 'Rp 12.500.000', terbit: '30 Apr 2025', jatuh: '14 Mei 2025', status: 'Menunggu' },
  { no: 'INV-2024-046', so: 'SO-2024-046', perihal: 'Jasa Trucking JKT–SMG',      jumlah: 'Rp 8.200.000',  terbit: '30 Apr 2025', jatuh: '14 Mei 2025', status: 'Menunggu' },
  { no: 'INV-2024-045', so: 'SO-2024-045', perihal: 'Jasa Trucking JKT–SBY',      jumlah: 'Rp 15.750.000', terbit: '29 Apr 2025', jatuh: '13 Mei 2025', status: 'Lunas'    },
  { no: 'INV-2024-038', so: 'SO-2024-038', perihal: 'Sea Freight JKT–Bali',        jumlah: 'Rp 5.900.000',  terbit: '25 Apr 2025', jatuh: '9 Mei 2025',  status: 'Lunas'    },
  { no: 'INV-2024-029', so: 'SO-2024-029', perihal: 'Sea Freight JKT–Makassar',    jumlah: 'Rp 8.200.000',  terbit: '15 Apr 2025', jatuh: '29 Apr 2025', status: 'Lunas'    },
  { no: 'INV-2024-021', so: 'SO-2024-021', perihal: 'Sea Freight SBY–Makassar',    jumlah: 'Rp 6.400.000',  terbit: '5 Apr 2025',  jatuh: '19 Apr 2025', status: 'Lunas'    },
]

const STATUS_COLOR: Record<string, string> = {
  'Lunas':    'oklch(0.5 0.16 145)',
  'Menunggu': 'oklch(0.52 0.19 50)',
  'Overdue':  'oklch(0.52 0.19 10)',
}

const COLS = [
  { label: 'No Invoice', w: '150px' },
  { label: 'Ref SO',     w: '130px' },
  { label: 'Perihal',    w: '1fr'   },
  { label: 'Jumlah',     w: '160px' },
  { label: 'Terbit',     w: '120px' },
  { label: 'Jatuh Tempo',w: '120px' },
  { label: 'Status',     w: '100px' },
  { label: 'Aksi',       w: '110px' },
]
const gridCols = COLS.map(c => c.w).join(' ')

export default function Invoice() {
  const [q, setQ] = useState('')

  const rows = DATA.filter(r =>
    [r.no, r.so, r.perihal, r.status].some(v => v.toLowerCase().includes(q.toLowerCase()))
  )

  const totalLunas   = DATA.filter(d => d.status === 'Lunas').reduce((s, d) => s + parseInt(d.jumlah.replace(/[^0-9]/g, '')), 0)
  const totalPending = DATA.filter(d => d.status !== 'Lunas').reduce((s, d) => s + parseInt(d.jumlah.replace(/[^0-9]/g, '')), 0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {[
          { label: 'Total Invoice',    value: DATA.length,                                    color: 'var(--text-1)'        },
          { label: 'Sudah Lunas',      value: DATA.filter(d => d.status === 'Lunas').length, color: 'oklch(0.5 0.16 145)' },
          { label: 'Menunggu Bayar',   value: 'Rp ' + Math.round(totalPending / 1000000) + ' jt', color: 'oklch(0.52 0.19 50)' },
          { label: 'Total Dibayar',    value: 'Rp ' + Math.round(totalLunas / 1000000) + ' jt',   color: ACCENT                 },
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 18px' }}>
            <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontFamily: '"Poppins",sans-serif', fontSize: 22, fontWeight: 400, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, height: 38, flex: 1, maxWidth: 340 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari nomor invoice, SO…" style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 13, color: 'var(--text-1)' }} />
        </div>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{rows.length} invoice</span>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: gridCols, gap: '8px 16px', padding: '12px 20px', background: 'var(--bg-2)', borderBottom: '1px solid var(--border)' }}>
          {COLS.map(c => <span key={c.label} style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.8 }}>{c.label}</span>)}
        </div>
        {rows.map((row, i) => (
          <div key={row.no} style={{ display: 'grid', gridTemplateColumns: gridCols, gap: '8px 16px', padding: '13px 20px', borderBottom: i < rows.length - 1 ? '1px solid var(--border)' : 'none', alignItems: 'center' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <span style={{ fontSize: 12, fontFamily: 'ui-monospace,monospace', color: ACCENT, fontWeight: 600 }}>{row.no}</span>
            <span style={{ fontSize: 12, fontFamily: 'ui-monospace,monospace', color: 'var(--text-3)' }}>{row.so}</span>
            <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-1)' }}>{row.perihal}</span>
            <span style={{ fontSize: 13, fontFamily: 'ui-monospace,monospace', fontWeight: 600, color: 'var(--text-1)' }}>{row.jumlah}</span>
            <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{row.terbit}</span>
            <span style={{ fontSize: 12, color: row.status === 'Overdue' ? 'oklch(0.52 0.19 10)' : 'var(--text-3)' }}>{row.jatuh}</span>
            <Tag color={STATUS_COLOR[row.status] ?? ACCENT}>{row.status}</Tag>
            <div style={{ display: 'flex', gap: 6 }}>
              <button style={{ height: 28, padding: '0 10px', border: '1px solid var(--border)', borderRadius: 6, background: 'transparent', fontSize: 11.5, color: 'var(--text-2)', fontFamily: 'inherit', cursor: 'pointer' }}>Download</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: `oklch(0.52 0.18 180 / 0.06)`, border: `1px solid oklch(0.52 0.18 180 / 0.20)`, borderRadius: 10, padding: '14px 20px', fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>
        Butuh bukti pembayaran atau dokumen invoice asli? Hubungi tim Finance KayOcean di <strong style={{ color: ACCENT }}>finance@kayocean.com</strong> atau telepon <strong style={{ color: ACCENT }}>+62 21 5555 1234</strong>.
      </div>
    </div>
  )
}
