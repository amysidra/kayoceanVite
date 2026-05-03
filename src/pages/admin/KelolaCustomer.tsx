import { useState } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.55 0.18 260)'
const CUST_ACCENT = 'oklch(0.52 0.18 180)'

const DATA = [
  { id: 'CST-001', nama: 'PT Maju Bersama',    email: 'ops@majubersama.co.id',   kode: 'MB-001', dibuat: 'Jan 2024', lastLogin: '2 Mei 2025',  totalSO: 18, status: 'Aktif'       },
  { id: 'CST-002', nama: 'PT Lautan Mas',       email: 'logistik@lautanmas.com',  kode: 'LM-002', dibuat: 'Feb 2024', lastLogin: '1 Mei 2025',  totalSO: 14, status: 'Aktif'       },
  { id: 'CST-003', nama: 'CV Nusantara Trans',  email: 'nusantara@gmail.com',     kode: 'NT-003', dibuat: 'Mar 2024', lastLogin: '28 Apr 2025', totalSO: 9,  status: 'Aktif'       },
  { id: 'CST-004', nama: 'PT Indo Freight',     email: 'indo@indofreight.com',    kode: 'IF-004', dibuat: 'Mar 2024', lastLogin: '3 Mei 2025',  totalSO: 12, status: 'Aktif'       },
  { id: 'CST-005', nama: 'CV Global Cargo',     email: 'global@cargo.co.id',      kode: 'GC-005', dibuat: 'Apr 2024', lastLogin: '25 Apr 2025', totalSO: 6,  status: 'Aktif'       },
  { id: 'CST-006', nama: 'PT Samudra Nusa',     email: 'samudra@nusa.com',        kode: 'SN-006', dibuat: 'Apr 2024', lastLogin: '—',           totalSO: 4,  status: 'Belum Aktif' },
  { id: 'CST-007', nama: 'CV Prima Express',    email: 'prima@express.id',        kode: 'PE-007', dibuat: 'May 2024', lastLogin: '—',           totalSO: 3,  status: 'Belum Aktif' },
]

const STATUS_COLOR: Record<string, string> = {
  'Aktif':       'oklch(0.5 0.16 145)',
  'Belum Aktif': 'oklch(0.52 0.19 50)',
  'Nonaktif':    'oklch(0.52 0.19 10)',
}

const COLS = [
  { label: 'ID',         w: '90px'  },
  { label: 'Perusahaan', w: '1fr'   },
  { label: 'Email Login',w: '220px' },
  { label: 'Kode',       w: '90px'  },
  { label: 'Dibuat',     w: '90px'  },
  { label: 'Last Login', w: '120px' },
  { label: 'Total SO',   w: '80px'  },
  { label: 'Status',     w: '110px' },
  { label: 'Aksi',       w: '120px' },
]
const gridCols = COLS.map(c => c.w).join(' ')

export default function KelolaCustomer() {
  const [q, setQ]       = useState('')
  const [showForm, setShowForm] = useState(false)

  const rows = DATA.filter(r =>
    [r.id, r.nama, r.email, r.kode, r.status].some(v => v.toLowerCase().includes(q.toLowerCase()))
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {[
          { label: 'Total Customer',  value: DATA.length,                                     color: 'var(--text-1)'        },
          { label: 'Aktif',           value: DATA.filter(d => d.status === 'Aktif').length,   color: 'oklch(0.5 0.16 145)' },
          { label: 'Belum Aktif',     value: DATA.filter(d => d.status === 'Belum Aktif').length, color: 'oklch(0.52 0.19 50)' },
          { label: 'Total SO',        value: DATA.reduce((s, d) => s + d.totalSO, 0),         color: CUST_ACCENT             },
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 18px' }}>
            <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontFamily: '"Poppins",sans-serif', fontSize: 22, fontWeight: 400, color: s.color }}>{s.value}</div>
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <button onClick={() => setShowForm(true)} style={{ height: 38, padding: '0 16px', background: ACCENT, color: '#fff', border: 0, borderRadius: 8, fontSize: 13, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>
          + Buat ID Customer
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, height: 38, flex: 1, maxWidth: 360 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari perusahaan, email, kode…" style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 13, color: 'var(--text-1)' }} />
        </div>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{rows.length} customer</span>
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
            <span style={{ fontSize: 13, color: 'var(--text-1)', fontWeight: 500 }}>{row.nama}</span>
            <span style={{ fontSize: 11.5, color: 'var(--text-3)', fontFamily: 'ui-monospace,monospace' }}>{row.email}</span>
            <span style={{ fontSize: 12, fontFamily: 'ui-monospace,monospace', fontWeight: 600, color: CUST_ACCENT }}>{row.kode}</span>
            <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{row.dibuat}</span>
            <span style={{ fontSize: 11.5, fontFamily: 'ui-monospace,monospace', color: row.lastLogin === '—' ? 'var(--text-3)' : 'var(--text-2)' }}>{row.lastLogin}</span>
            <span style={{ fontSize: 14, fontWeight: 600, fontFamily: '"Poppins",sans-serif', color: row.totalSO > 0 ? 'var(--text-1)' : 'var(--text-3)' }}>{row.totalSO}</span>
            <Tag color={STATUS_COLOR[row.status] ?? 'oklch(0.55 0.15 250)'}>{row.status}</Tag>
            <div style={{ display: 'flex', gap: 6 }}>
              <button style={{ height: 28, padding: '0 10px', border: '1px solid var(--border)', borderRadius: 6, background: 'transparent', fontSize: 11.5, color: 'var(--text-2)', fontFamily: 'inherit', cursor: 'pointer' }}>Edit</button>
              <button style={{ height: 28, padding: '0 10px', border: `1px solid oklch(0.52 0.19 50 / 0.4)`, borderRadius: 6, background: 'transparent', fontSize: 11.5, color: 'oklch(0.52 0.19 50)', fontFamily: 'inherit', cursor: 'pointer' }}>Reset PW</button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.40)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setShowForm(false)}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '28px 32px', width: 480, boxShadow: '0 24px 80px rgba(0,0,0,0.18)' }}
            onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-1)', marginBottom: 4 }}>Buat ID Customer Baru</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 24 }}>Customer akan mendapatkan akses ke portal untuk melihat pengiriman & invoice mereka.</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { label: 'Nama Perusahaan', placeholder: 'PT / CV …' },
                { label: 'Email Login',     placeholder: 'ops@perusahaan.com' },
                { label: 'No Telepon',      placeholder: '+62 …' },
              ].map(f => (
                <div key={f.label}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'var(--text-2)', marginBottom: 6 }}>{f.label}</label>
                  <input placeholder={f.placeholder} style={{ width: '100%', height: 40, padding: '0 12px', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--input-bg)', fontFamily: 'inherit', fontSize: 13, color: 'var(--text-1)', outline: 'none', boxSizing: 'border-box' }} />
                </div>
              ))}
              <div style={{ background: `oklch(0.52 0.18 180 / 0.08)`, border: `1px solid oklch(0.52 0.18 180 / 0.25)`, borderRadius: 8, padding: '10px 14px', fontSize: 12, color: 'var(--text-2)', lineHeight: 1.6 }}>
                Password sementara akan digenerate otomatis dan dikirim ke email customer.
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                <button onClick={() => setShowForm(false)} style={{ flex: 1, height: 40, background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, fontWeight: 500, color: 'var(--text-2)', fontFamily: 'inherit', cursor: 'pointer' }}>Batal</button>
                <button onClick={() => setShowForm(false)} style={{ flex: 1, height: 40, background: ACCENT, color: '#fff', border: 0, borderRadius: 8, fontSize: 13, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>Buat Akun</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
