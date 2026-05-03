import { useState } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.55 0.18 260)'

const DATA = [
  { waktu: '03 Mei 09:14', user: 'Sari Dewi',       role: 'Finance',  aksi: 'Login berhasil',                  ip: '192.168.1.10', status: 'Sukses' },
  { waktu: '03 Mei 09:01', user: 'Budi Santoso',    role: 'CSO',      aksi: 'Buka halaman List SO',            ip: '192.168.1.11', status: 'Sukses' },
  { waktu: '03 Mei 08:55', user: 'Hendra Wijaya',   role: 'Trucking', aksi: 'Login berhasil',                  ip: '192.168.1.14', status: 'Sukses' },
  { waktu: '03 Mei 08:42', user: 'Admin System',    role: 'Admin',    aksi: 'Buat user baru: USR-010',         ip: '192.168.1.1',  status: 'Sukses' },
  { waktu: '03 Mei 08:15', user: 'PT Maju Bersama', role: 'Customer', aksi: 'Cek status pengiriman SO-047',    ip: '103.21.x.x',   status: 'Sukses' },
  { waktu: '03 Mei 07:33', user: 'Joko Susanto',    role: 'Marketing',aksi: 'Login gagal — salah password',   ip: '192.168.1.15', status: 'Gagal'  },
  { waktu: '02 Mei 17:33', user: 'Dewi Kusuma',     role: 'Marketing',aksi: 'Download laporan Q1 2025',       ip: '192.168.1.12', status: 'Sukses' },
  { waktu: '02 Mei 16:20', user: 'Reza Pratama',    role: 'Sales',    aksi: 'Login berhasil',                  ip: '192.168.1.13', status: 'Sukses' },
  { waktu: '02 Mei 15:11', user: 'PT Indo Freight',  role: 'Customer', aksi: 'Download invoice INV-2024-040',  ip: '110.44.x.x',   status: 'Sukses' },
  { waktu: '02 Mei 14:05', user: 'Joko Susanto',    role: 'Marketing',aksi: 'Login gagal — akun terkunci',    ip: '192.168.1.15', status: 'Gagal'  },
  { waktu: '02 Mei 11:30', user: 'Sigit',           role: 'CEO',      aksi: 'Buka dashboard CEO',              ip: '192.168.1.5',  status: 'Sukses' },
  { waktu: '02 Mei 09:10', user: 'Admin System',    role: 'Admin',    aksi: 'Reset password: USR-004',         ip: '192.168.1.1',  status: 'Sukses' },
  { waktu: '01 Mei 16:45', user: 'PT Lautan Mas',   role: 'Customer', aksi: 'Cek invoice INV-2024-044',       ip: '114.30.x.x',   status: 'Sukses' },
  { waktu: '01 Mei 14:22', user: 'Budi Santoso',    role: 'CSO',      aksi: 'Update status SO-2024-047',      ip: '192.168.1.11', status: 'Sukses' },
  { waktu: '01 Mei 09:08', user: 'Admin System',    role: 'Admin',    aksi: 'Nonaktifkan user: USR-009',      ip: '192.168.1.1',  status: 'Sukses' },
]

const ROLE_COLOR: Record<string, string> = {
  'Sales':     'oklch(0.45 0.18 270)',
  'Marketing': 'oklch(0.5 0.18 200)',
  'CSO':       'oklch(0.52 0.19 10)',
  'Finance':   'oklch(0.52 0.15 220)',
  'Trucking':  'oklch(0.50 0.17 155)',
  'CEO':       'oklch(0.40 0.10 260)',
  'Admin':     ACCENT,
  'Customer':  'oklch(0.52 0.18 180)',
}

const STATUS_COLOR: Record<string, string> = {
  'Sukses': 'oklch(0.5 0.16 145)',
  'Gagal':  'oklch(0.52 0.19 10)',
}

const ROLES_FILTER = ['Semua Role', 'Sales', 'Marketing', 'CSO', 'Finance', 'Trucking', 'CEO', 'Admin', 'Customer']

const COLS = [
  { label: 'Waktu',   w: '150px' },
  { label: 'User',    w: '160px' },
  { label: 'Role',    w: '110px' },
  { label: 'Aksi',    w: '1fr'   },
  { label: 'IP',      w: '120px' },
  { label: 'Status',  w: '90px'  },
]
const gridCols = COLS.map(c => c.w).join(' ')

export default function LogAktivitas() {
  const [q, setQ]     = useState('')
  const [rf, setRF]   = useState('Semua Role')
  const [sf, setSF]   = useState('Semua Status')

  const rows = DATA.filter(r => {
    const matchQ  = [r.user, r.aksi, r.ip].some(v => v.toLowerCase().includes(q.toLowerCase()))
    const matchR  = rf === 'Semua Role'   || r.role   === rf
    const matchS  = sf === 'Semua Status' || r.status === sf
    return matchQ && matchR && matchS
  })

  const gagalCount = DATA.filter(d => d.status === 'Gagal').length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {[
          { label: 'Total Log',   value: DATA.length,                                      color: 'var(--text-1)' },
          { label: 'Sukses',      value: DATA.filter(d => d.status === 'Sukses').length,   color: 'oklch(0.5 0.16 145)' },
          { label: 'Gagal',       value: gagalCount,                                       color: 'oklch(0.52 0.19 10)' },
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 18px' }}>
            <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontFamily: '"Poppins",sans-serif', fontSize: 22, fontWeight: 400, color: s.color }}>{s.value}</div>
          </div>
        ))}
        {gagalCount > 0 && (
          <div style={{ padding: '10px 16px', background: 'oklch(0.52 0.19 10 / 0.08)', border: '1px solid oklch(0.52 0.19 10 / 0.25)', borderRadius: 10, fontSize: 12.5, color: 'oklch(0.52 0.19 10)', fontWeight: 500 }}>
            ⚠ {gagalCount} login gagal terdeteksi — periksa akun terkait
          </div>
        )}
        <div style={{ flex: 1 }} />
        <button style={{ height: 34, padding: '0 14px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 7, fontSize: 12.5, fontWeight: 500, color: 'var(--text-2)', fontFamily: 'inherit', cursor: 'pointer' }}>
          Export CSV
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, height: 38, width: 280 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari user, aksi, IP…" style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 13, color: 'var(--text-1)' }} />
        </div>
        <select value={rf} onChange={e => setRF(e.target.value)}
          style={{ height: 38, padding: '0 12px', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--surface)', fontFamily: 'inherit', fontSize: 13, color: 'var(--text-2)', cursor: 'pointer', outline: 'none' }}>
          {ROLES_FILTER.map(r => <option key={r}>{r}</option>)}
        </select>
        <select value={sf} onChange={e => setSF(e.target.value)}
          style={{ height: 38, padding: '0 12px', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--surface)', fontFamily: 'inherit', fontSize: 13, color: 'var(--text-2)', cursor: 'pointer', outline: 'none' }}>
          {['Semua Status', 'Sukses', 'Gagal'].map(s => <option key={s}>{s}</option>)}
        </select>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{rows.length} log</span>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: gridCols, gap: '8px 16px', padding: '12px 20px', background: 'var(--bg-2)', borderBottom: '1px solid var(--border)' }}>
          {COLS.map(c => <span key={c.label} style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.8 }}>{c.label}</span>)}
        </div>
        {rows.map((row, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: gridCols, gap: '8px 16px', padding: '12px 20px', borderBottom: i < rows.length - 1 ? '1px solid var(--border)' : 'none', alignItems: 'center', background: row.status === 'Gagal' ? 'oklch(0.52 0.19 10 / 0.03)' : 'transparent' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={e => (e.currentTarget.style.background = row.status === 'Gagal' ? 'oklch(0.52 0.19 10 / 0.03)' : 'transparent')}>
            <span style={{ fontSize: 11.5, fontFamily: 'ui-monospace,monospace', color: 'var(--text-3)' }}>{row.waktu}</span>
            <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-1)' }}>{row.user}</span>
            <Tag color={ROLE_COLOR[row.role] ?? ACCENT}>{row.role}</Tag>
            <span style={{ fontSize: 12.5, color: 'var(--text-2)' }}>{row.aksi}</span>
            <span style={{ fontSize: 11.5, fontFamily: 'ui-monospace,monospace', color: 'var(--text-3)' }}>{row.ip}</span>
            <Tag color={STATUS_COLOR[row.status] ?? 'oklch(0.55 0.15 250)'}>{row.status}</Tag>
          </div>
        ))}
      </div>
    </div>
  )
}
