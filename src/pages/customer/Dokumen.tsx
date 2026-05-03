import { useState } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.52 0.18 180)'

const DATA = [
  { id: 'DOC-001', tipe: 'Surat Jalan', so: 'SO-2024-047', deskripsi: 'Surat jalan pengiriman Trucking JKT–SBY',   tgl: '3 Mei 2025',  status: 'Tersedia' },
  { id: 'DOC-002', tipe: 'Invoice',     so: 'SO-2024-047', deskripsi: 'Invoice tagihan INV-2024-047',               tgl: '30 Apr 2025', status: 'Tersedia' },
  { id: 'DOC-003', tipe: 'Surat Jalan', so: 'SO-2024-046', deskripsi: 'Surat jalan pengiriman Trucking JKT–SMG',   tgl: '3 Mei 2025',  status: 'Tersedia' },
  { id: 'DOC-004', tipe: 'Surat Jalan', so: 'SO-2024-045', deskripsi: 'Surat jalan pengiriman Trucking JKT–SBY',   tgl: '1 Mei 2025',  status: 'Tersedia' },
  { id: 'DOC-005', tipe: 'Invoice',     so: 'SO-2024-045', deskripsi: 'Invoice tagihan INV-2024-045',               tgl: '29 Apr 2025', status: 'Tersedia' },
  { id: 'DOC-006', tipe: 'B/L',         so: 'SO-2024-038', deskripsi: 'Bill of Lading Sea Freight JKT–Bali',        tgl: '25 Apr 2025', status: 'Tersedia' },
  { id: 'DOC-007', tipe: 'Invoice',     so: 'SO-2024-038', deskripsi: 'Invoice tagihan INV-2024-038',               tgl: '25 Apr 2025', status: 'Tersedia' },
  { id: 'DOC-008', tipe: 'B/L',         so: 'SO-2024-029', deskripsi: 'Bill of Lading Sea Freight JKT–Makassar',    tgl: '15 Apr 2025', status: 'Tersedia' },
  { id: 'DOC-009', tipe: 'Invoice',     so: 'SO-2024-029', deskripsi: 'Invoice tagihan INV-2024-029',               tgl: '15 Apr 2025', status: 'Tersedia' },
  { id: 'DOC-010', tipe: 'B/L',         so: 'SO-2024-021', deskripsi: 'Bill of Lading Sea Freight SBY–Makassar',    tgl: '5 Apr 2025',  status: 'Tersedia' },
]

const TIPE_COLOR: Record<string, string> = {
  'Surat Jalan': 'oklch(0.50 0.17 155)',
  'Invoice':     ACCENT,
  'B/L':         'oklch(0.45 0.18 270)',
  'COO':         'oklch(0.52 0.19 50)',
  'Manifest':    'oklch(0.52 0.15 220)',
}

const TIPE_ICON: Record<string, string> = {
  'Surat Jalan': '🚚',
  'Invoice':     '💰',
  'B/L':         '⚓',
  'COO':         '📋',
  'Manifest':    '📄',
}

const COLS = [
  { label: 'ID',         w: '90px'  },
  { label: 'Tipe',       w: '130px' },
  { label: 'Ref SO',     w: '130px' },
  { label: 'Deskripsi',  w: '1fr'   },
  { label: 'Tanggal',    w: '120px' },
  { label: 'Status',     w: '100px' },
  { label: 'Aksi',       w: '100px' },
]
const gridCols = COLS.map(c => c.w).join(' ')

const TIPE_FILTER = ['Semua', 'Surat Jalan', 'Invoice', 'B/L', 'COO', 'Manifest']

export default function Dokumen() {
  const [q, setQ]   = useState('')
  const [tf, setTF] = useState('Semua')

  const rows = DATA.filter(r => {
    const matchQ = [r.id, r.so, r.deskripsi, r.tipe].some(v => v.toLowerCase().includes(q.toLowerCase()))
    const matchT = tf === 'Semua' || r.tipe === tf
    return matchQ && matchT
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {Object.entries(
          DATA.reduce((acc, d) => { acc[d.tipe] = (acc[d.tipe] ?? 0) + 1; return acc }, {} as Record<string, number>)
        ).map(([tipe, count]) => (
          <div key={tipe} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 18 }}>{TIPE_ICON[tipe] ?? '📄'}</span>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{tipe}</div>
              <div style={{ fontSize: 18, fontWeight: 600, fontFamily: '"Poppins",sans-serif', color: TIPE_COLOR[tipe] ?? ACCENT }}>{count}</div>
            </div>
          </div>
        ))}
        <div style={{ flex: 1 }} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, height: 38, width: 300 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari dokumen, nomor SO…" style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 13, color: 'var(--text-1)' }} />
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {TIPE_FILTER.map(t => (
            <button key={t} onClick={() => setTF(t)}
              style={{ height: 32, padding: '0 12px', border: `1px solid ${tf === t ? ACCENT : 'var(--border)'}`, borderRadius: 6, background: tf === t ? `oklch(0.52 0.18 180 / 0.10)` : 'transparent', color: tf === t ? ACCENT : 'var(--text-2)', fontSize: 12, fontWeight: tf === t ? 600 : 400, fontFamily: 'inherit', cursor: 'pointer' }}>
              {t}
            </button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{rows.length} dokumen</span>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: gridCols, gap: '8px 16px', padding: '12px 20px', background: 'var(--bg-2)', borderBottom: '1px solid var(--border)' }}>
          {COLS.map(c => <span key={c.label} style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.8 }}>{c.label}</span>)}
        </div>
        {rows.map((row, i) => (
          <div key={row.id} style={{ display: 'grid', gridTemplateColumns: gridCols, gap: '8px 16px', padding: '13px 20px', borderBottom: i < rows.length - 1 ? '1px solid var(--border)' : 'none', alignItems: 'center' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <span style={{ fontSize: 11.5, fontFamily: 'ui-monospace,monospace', color: 'var(--text-3)' }}>{row.id}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 14 }}>{TIPE_ICON[row.tipe] ?? '📄'}</span>
              <Tag color={TIPE_COLOR[row.tipe] ?? ACCENT}>{row.tipe}</Tag>
            </div>
            <span style={{ fontSize: 12, fontFamily: 'ui-monospace,monospace', color: ACCENT, fontWeight: 600 }}>{row.so}</span>
            <span style={{ fontSize: 12.5, color: 'var(--text-2)' }}>{row.deskripsi}</span>
            <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{row.tgl}</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'oklch(0.5 0.16 145)' }}>{row.status}</span>
            <button style={{ height: 28, padding: '0 10px', background: ACCENT, color: '#fff', border: 0, borderRadius: 6, fontSize: 11.5, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
