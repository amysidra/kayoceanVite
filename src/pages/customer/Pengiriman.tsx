import { useState } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.52 0.18 180)'

const DATA = [
  { no: 'SO-2024-047', rute: 'Jakarta → Surabaya',  mode: 'Trucking', kendaraan: 'B 1234 AB',   driver: 'Hendra Wijaya',  etd: '3 Mei',  eta: '4 Mei',  status: 'Dalam Perjalanan' },
  { no: 'SO-2024-046', rute: 'Jakarta → Semarang',  mode: 'Trucking', kendaraan: 'B 8812 ZZ',   driver: 'Bima Saputra',   etd: '3 Mei',  eta: '4 Mei',  status: 'Muat Barang'      },
  { no: 'SO-2024-045', rute: 'Jakarta → Surabaya',  mode: 'Trucking', kendaraan: 'B 5678 CD',   driver: 'Doni Prasetyo',  etd: '1 Mei',  eta: '1 Mei',  status: 'Terkirim'         },
  { no: 'SO-2024-038', rute: 'Jakarta → Bali',      mode: 'Sea',      kendaraan: 'MV Meratus 1', driver: '—',             etd: '25 Apr', eta: '28 Apr', status: 'Terkirim'         },
  { no: 'SO-2024-029', rute: 'Jakarta → Makassar',  mode: 'Sea',      kendaraan: 'MV Tanto Mas', driver: '—',             etd: '15 Apr', eta: '18 Apr', status: 'Terkirim'         },
  { no: 'SO-2024-021', rute: 'Surabaya → Makassar', mode: 'Sea',      kendaraan: 'MV Sinar',     driver: '—',             etd: '5 Apr',  eta: '8 Apr',  status: 'Terkirim'         },
]

const STATUS_COLOR: Record<string, string> = {
  'Dalam Perjalanan': ACCENT,
  'Muat Barang':      'oklch(0.52 0.19 50)',
  'Terkirim':         'oklch(0.5 0.16 145)',
  'Proses Dok':       'oklch(0.52 0.15 220)',
}

const MODE_COLOR: Record<string, string> = {
  'Trucking': 'oklch(0.50 0.17 155)',
  'Sea':      'oklch(0.45 0.18 270)',
  'Air':      'oklch(0.52 0.19 50)',
}

const COLS = [
  { label: 'No SO',       w: '130px' },
  { label: 'Rute',        w: '1fr'   },
  { label: 'Mode',        w: '100px' },
  { label: 'Kendaraan',   w: '160px' },
  { label: 'Driver/Agen', w: '150px' },
  { label: 'ETD',         w: '70px'  },
  { label: 'ETA',         w: '70px'  },
  { label: 'Status',      w: '140px' },
]
const gridCols = COLS.map(c => c.w).join(' ')

export default function Pengiriman() {
  const [q, setQ] = useState('')
  const [sf, setSF] = useState('Semua')

  const rows = DATA.filter(r => {
    const matchQ = [r.no, r.rute, r.kendaraan, r.status].some(v => v.toLowerCase().includes(q.toLowerCase()))
    const matchS = sf === 'Semua' || r.status === sf
    return matchQ && matchS
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {[
          { label: 'Total Pengiriman', value: DATA.length,                                                       color: 'var(--text-1)' },
          { label: 'Aktif',            value: DATA.filter(d => d.status !== 'Terkirim').length,                 color: ACCENT },
          { label: 'Selesai',          value: DATA.filter(d => d.status === 'Terkirim').length,                 color: 'oklch(0.5 0.16 145)' },
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 18px' }}>
            <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontFamily: '"Poppins",sans-serif', fontSize: 22, fontWeight: 400, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, height: 38, flex: 1, maxWidth: 340 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari nomor SO, rute…" style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 13, color: 'var(--text-1)' }} />
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['Semua', 'Dalam Perjalanan', 'Muat Barang', 'Terkirim'].map(s => (
            <button key={s} onClick={() => setSF(s)}
              style={{ height: 32, padding: '0 12px', border: `1px solid ${sf === s ? ACCENT : 'var(--border)'}`, borderRadius: 6, background: sf === s ? `oklch(0.52 0.18 180 / 0.10)` : 'transparent', color: sf === s ? ACCENT : 'var(--text-2)', fontSize: 12, fontWeight: sf === s ? 600 : 400, fontFamily: 'inherit', cursor: 'pointer' }}>
              {s}
            </button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{rows.length} pengiriman</span>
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
            <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-1)' }}>{row.rute}</span>
            <Tag color={MODE_COLOR[row.mode] ?? ACCENT}>{row.mode}</Tag>
            <span style={{ fontSize: 12, fontFamily: 'ui-monospace,monospace', color: 'var(--text-2)' }}>{row.kendaraan}</span>
            <span style={{ fontSize: 12, color: 'var(--text-2)' }}>{row.driver}</span>
            <span style={{ fontSize: 11.5, fontFamily: 'ui-monospace,monospace', color: 'var(--text-3)' }}>{row.etd}</span>
            <span style={{ fontSize: 11.5, fontFamily: 'ui-monospace,monospace', color: row.status === 'Dalam Perjalanan' ? ACCENT : 'var(--text-3)', fontWeight: row.status === 'Dalam Perjalanan' ? 600 : 400 }}>{row.eta}</span>
            <Tag color={STATUS_COLOR[row.status] ?? ACCENT}>{row.status}</Tag>
          </div>
        ))}
      </div>
    </div>
  )
}
