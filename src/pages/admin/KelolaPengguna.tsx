import { useState } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.55 0.18 260)'

const DATA = [
  { id: 'USR-001', nama: 'Hendra Wijaya',   email: 'hendra@kayocean.com',   role: 'Trucking',  bergabung: 'Jan 2024', lastLogin: '3 Mei 2025',  status: 'Aktif'    },
  { id: 'USR-002', nama: 'Sari Dewi',       email: 'sari@kayocean.com',     role: 'Finance',   bergabung: 'Jan 2024', lastLogin: '3 Mei 2025',  status: 'Aktif'    },
  { id: 'USR-003', nama: 'Budi Santoso',    email: 'budi@kayocean.com',     role: 'CSO',       bergabung: 'Feb 2024', lastLogin: '3 Mei 2025',  status: 'Aktif'    },
  { id: 'USR-004', nama: 'Reza Pratama',    email: 'reza@kayocean.com',     role: 'Sales',     bergabung: 'Mar 2024', lastLogin: '1 Mei 2025',  status: 'Aktif'    },
  { id: 'USR-005', nama: 'Dewi Kusuma',     email: 'dewi@kayocean.com',     role: 'Marketing', bergabung: 'Mar 2024', lastLogin: '2 Mei 2025',  status: 'Aktif'    },
  { id: 'USR-006', nama: 'Sigit',           email: 'sigit@kayocean.com',    role: 'CEO',       bergabung: 'Jan 2024', lastLogin: '3 Mei 2025',  status: 'Aktif'    },
  { id: 'USR-007', nama: 'Ahmad Fauzi',     email: 'ahmad@kayocean.com',    role: 'Sales',     bergabung: 'Apr 2024', lastLogin: '30 Apr 2025', status: 'Aktif'    },
  { id: 'USR-008', nama: 'Renata Hartono',  email: 'renata@kayocean.com',   role: 'CSO',       bergabung: 'Apr 2024', lastLogin: '2 Mei 2025',  status: 'Aktif'    },
  { id: 'USR-009', nama: 'Joko Susanto',    email: 'joko@kayocean.com',     role: 'Marketing', bergabung: 'May 2024', lastLogin: '15 Jan 2025', status: 'Nonaktif' },
  { id: 'USR-010', nama: 'Admin System',    email: 'admin@kayocean.com',    role: 'Admin',     bergabung: 'Jan 2024', lastLogin: '3 Mei 2025',  status: 'Aktif'    },
]

const ROLE_COLOR: Record<string, string> = {
  'Sales':     'oklch(0.45 0.18 270)',
  'Marketing': 'oklch(0.5 0.18 200)',
  'CSO':       'oklch(0.52 0.19 10)',
  'Finance':   'oklch(0.52 0.15 220)',
  'Trucking':  'oklch(0.50 0.17 155)',
  'CEO':       'oklch(0.40 0.10 260)',
  'Admin':     ACCENT,
}

const STATUS_COLOR: Record<string, string> = {
  'Aktif':    'oklch(0.5 0.16 145)',
  'Nonaktif': 'oklch(0.52 0.19 10)',
}

const COLS = [
  { label: 'ID',           w: '90px'  },
  { label: 'Nama',         w: '1fr'   },
  { label: 'Email',        w: '220px' },
  { label: 'Role',         w: '110px' },
  { label: 'Bergabung',    w: '100px' },
  { label: 'Last Login',   w: '120px' },
  { label: 'Status',       w: '100px' },
  { label: 'Aksi',         w: '120px' },
]
const gridCols = COLS.map(c => c.w).join(' ')

const ROLES_FILTER = ['Semua', 'Sales', 'Marketing', 'CSO', 'Finance', 'Trucking', 'CEO', 'Admin']

export default function KelolaPengguna() {
  const [q, setQ]           = useState('')
  const [roleFilter, setRF] = useState('Semua')

  const rows = DATA.filter(r => {
    const matchQ    = [r.id, r.nama, r.email, r.status].some(v => v.toLowerCase().includes(q.toLowerCase()))
    const matchRole = roleFilter === 'Semua' || r.role === roleFilter
    return matchQ && matchRole
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {[
          { label: 'Total Pengguna', value: DATA.length,                              color: 'var(--text-1)' },
          { label: 'Aktif',          value: DATA.filter(d => d.status === 'Aktif').length,   color: 'oklch(0.5 0.16 145)' },
          { label: 'Nonaktif',       value: DATA.filter(d => d.status === 'Nonaktif').length, color: 'oklch(0.52 0.19 10)' },
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 18px' }}>
            <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontFamily: '"Poppins",sans-serif', fontSize: 22, fontWeight: 400, color: s.color }}>{s.value}</div>
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <button style={{ height: 38, padding: '0 16px', background: ACCENT, color: '#fff', border: 0, borderRadius: 8, fontSize: 13, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>
          + Tambah Pengguna
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, height: 38, width: 300 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari nama, email, ID…" style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 13, color: 'var(--text-1)' }} />
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {ROLES_FILTER.map(r => (
            <button key={r} onClick={() => setRF(r)}
              style={{ height: 32, padding: '0 12px', border: `1px solid ${roleFilter === r ? ACCENT : 'var(--border)'}`, borderRadius: 6, background: roleFilter === r ? `oklch(0.55 0.18 260 / 0.10)` : 'transparent', color: roleFilter === r ? ACCENT : 'var(--text-2)', fontSize: 12, fontWeight: roleFilter === r ? 600 : 400, fontFamily: 'inherit', cursor: 'pointer' }}>
              {r}
            </button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{rows.length} pengguna</span>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: gridCols, gap: '8px 16px', padding: '12px 20px', background: 'var(--bg-2)', borderBottom: '1px solid var(--border)' }}>
          {COLS.map(c => <span key={c.label} style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 0.8 }}>{c.label}</span>)}
        </div>
        {rows.map((row, i) => (
          <div key={row.id} style={{ display: 'grid', gridTemplateColumns: gridCols, gap: '8px 16px', padding: '12px 20px', borderBottom: i < rows.length - 1 ? '1px solid var(--border)' : 'none', alignItems: 'center' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <span style={{ fontSize: 11.5, fontFamily: 'ui-monospace,monospace', color: ACCENT, fontWeight: 600 }}>{row.id}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 28, height: 28, borderRadius: 14, background: `linear-gradient(135deg,${ACCENT},oklch(0.45 0.20 280))`, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, flexShrink: 0 }}>
                {row.nama.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <span style={{ fontSize: 13, color: 'var(--text-1)', fontWeight: 500 }}>{row.nama}</span>
            </div>
            <span style={{ fontSize: 12, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace' }}>{row.email}</span>
            <Tag color={ROLE_COLOR[row.role] ?? ACCENT}>{row.role}</Tag>
            <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{row.bergabung}</span>
            <span style={{ fontSize: 12, fontFamily: 'ui-monospace,monospace', color: 'var(--text-3)' }}>{row.lastLogin}</span>
            <Tag color={STATUS_COLOR[row.status] ?? 'oklch(0.55 0.15 250)'}>{row.status}</Tag>
            <div style={{ display: 'flex', gap: 6 }}>
              <button style={{ height: 28, padding: '0 10px', border: '1px solid var(--border)', borderRadius: 6, background: 'transparent', fontSize: 11.5, color: 'var(--text-2)', fontFamily: 'inherit', cursor: 'pointer' }}>Edit</button>
              <button style={{ height: 28, padding: '0 10px', border: `1px solid ${row.status === 'Aktif' ? 'oklch(0.52 0.19 10 / 0.4)' : 'oklch(0.5 0.16 145 / 0.4)'}`, borderRadius: 6, background: 'transparent', fontSize: 11.5, color: row.status === 'Aktif' ? 'oklch(0.52 0.19 10)' : 'oklch(0.5 0.16 145)', fontFamily: 'inherit', cursor: 'pointer' }}>
                {row.status === 'Aktif' ? 'Nonaktif' : 'Aktifkan'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
