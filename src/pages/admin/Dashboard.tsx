import { useState, useEffect } from 'react'

const ACCENT = 'oklch(0.55 0.18 260)'

function useMountProgress(delay = 0, duration = 700) {
  const [p, setP] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => {
      let start: number
      const tick = (now: number) => {
        if (!start) start = now
        setP(Math.min((now - start) / duration, 1))
        if (now - start < duration) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, delay)
    return () => clearTimeout(t)
  }, [delay, duration])
  return p
}

function AnimatedNumber({ value, delay = 0 }: { value: number; delay?: number }) {
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => {
      let start: number
      const tick = (now: number) => {
        if (!start) start = now
        const ratio = Math.min((now - start) / 900, 1)
        setDisplay(Math.round(ratio * value))
        if (ratio < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return <>{display}</>
}

const LOGIN_HARI = [
  { hari: 'Sen', count: 8 },
  { hari: 'Sel', count: 10 },
  { hari: 'Rab', count: 7 },
  { hari: 'Kam', count: 12 },
  { hari: 'Jum', count: 9 },
  { hari: 'Sab', count: 4 },
  { hari: 'Min', count: 7 },
]

const ROLE_DIST = [
  { role: 'Trucking',  count: 8, color: 'oklch(0.50 0.17 155)' },
  { role: 'Sales',     count: 3, color: 'oklch(0.45 0.18 270)' },
  { role: 'CSO',       count: 2, color: 'oklch(0.52 0.19 10)'  },
  { role: 'Marketing', count: 2, color: 'oklch(0.5 0.18 200)'  },
  { role: 'Finance',   count: 1, color: 'oklch(0.52 0.15 220)' },
  { role: 'CEO',       count: 1, color: 'oklch(0.40 0.10 260)' },
  { role: 'Admin',     count: 1, color: ACCENT                 },
]
const totalUsers = ROLE_DIST.reduce((s, r) => s + r.count, 0)

const RECENT = [
  { waktu: '09:14', user: 'Sari Dewi',       role: 'Finance',  aksi: 'Login berhasil',            ok: true  },
  { waktu: '09:01', user: 'Budi Santoso',    role: 'CSO',      aksi: 'Buka halaman List SO',      ok: true  },
  { waktu: '08:55', user: 'Hendra Wijaya',   role: 'Trucking', aksi: 'Login berhasil',            ok: true  },
  { waktu: '08:42', user: 'Admin System',    role: 'Admin',    aksi: 'Buat user baru: USR-010',   ok: true  },
  { waktu: '08:15', user: 'PT Maju Bersama', role: 'Customer', aksi: 'Cek status pengiriman',     ok: true  },
  { waktu: '07:33', user: 'Joko Susanto',    role: 'Marketing',aksi: 'Login gagal (salah pw)',    ok: false },
]

const SYS_STATUS = [
  { label: 'Uptime Sistem',    value: '99.9%',    color: 'oklch(0.5 0.16 145)' },
  { label: 'Last Backup',      value: 'Hari ini 04:00', color: 'var(--text-1)' },
  { label: 'Database',         value: 'Normal',   color: 'oklch(0.5 0.16 145)' },
  { label: 'Pengguna Online',  value: '4 aktif',  color: ACCENT               },
]

function BarChart({ data, p }: { data: typeof LOGIN_HARI; p: number }) {
  const max = Math.max(...data.map(d => d.count))
  const H = 80
  return (
    <svg width="100%" viewBox="0 0 440 108" preserveAspectRatio="none" style={{ display: 'block' }}>
      {data.map((d, i) => {
        const bw = 40, gap = 22.8, x = 12 + i * (bw + gap)
        const bh = (d.count / max) * H * p
        return (
          <g key={d.hari}>
            <rect x={x} y={H - bh} width={bw} height={bh} rx={5} fill={ACCENT} opacity={0.7 + 0.3 * (d.count / max)} />
            <text x={x + bw / 2} y={H + 17} textAnchor="middle" fontSize={10.5} fill="var(--text-3)" fontFamily="inherit">{d.hari}</text>
            {bh > 16 && <text x={x + bw / 2} y={H - bh + 13} textAnchor="middle" fontSize={10} fill="#fff" fontWeight="600" fontFamily="inherit">{d.count}</text>}
          </g>
        )
      })}
    </svg>
  )
}

export default function Dashboard() {
  const p0 = useMountProgress(0, 500)
  const p1 = useMountProgress(200, 700)

  const KPIS = [
    { label: 'Total Pengguna',   value: 10, sub: '+2 bulan ini',     color: ACCENT },
    { label: 'Login Hari Ini',   value: 7,  sub: 'dari 10 akun',     color: 'oklch(0.5 0.16 145)' },
    { label: 'Customer Portal',  value: 7,  sub: '5 aktif, 2 pending',color: 'oklch(0.52 0.18 180)' },
    { label: 'Session Aktif',    value: 4,  sub: 'saat ini online',   color: 'oklch(0.52 0.19 50)' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
        {KPIS.map((k, i) => (
          <div key={k.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 20px', opacity: p0 }}>
            <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 6 }}>{k.label}</div>
            <div style={{ fontSize: 28, fontWeight: 400, fontFamily: '"Poppins",sans-serif', color: k.color, lineHeight: 1 }}>
              <AnimatedNumber value={k.value} delay={i * 80} />
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 4 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16 }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 24px' }}>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-1)' }}>Login per Hari</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>7 hari terakhir — semua role</div>
          </div>
          <BarChart data={LOGIN_HARI} p={p1} />
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 24px' }}>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-1)', marginBottom: 16 }}>User per Role</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {ROLE_DIST.map(r => (
              <div key={r.role}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: 'var(--text-2)' }}>{r.role}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: r.color }}>{r.count}</span>
                </div>
                <div style={{ height: 5, borderRadius: 3, background: 'var(--bg-2)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(r.count / totalUsers) * 100 * p1}%`, background: r.color, borderRadius: 3 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: 16 }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-1)' }}>Aktivitas Hari Ini</div>
            <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{RECENT.length} event</span>
          </div>
          {RECENT.map((a, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '56px 150px 90px 1fr 70px', gap: '8px 14px', padding: '11px 20px', borderBottom: i < RECENT.length - 1 ? '1px solid var(--border)' : 'none', alignItems: 'center' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
              <span style={{ fontSize: 11.5, fontFamily: 'ui-monospace,monospace', color: 'var(--text-3)' }}>{a.waktu}</span>
              <span style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text-1)' }}>{a.user}</span>
              <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{a.role}</span>
              <span style={{ fontSize: 12, color: 'var(--text-2)' }}>{a.aksi}</span>
              <span style={{ fontSize: 11.5, fontWeight: 600, color: a.ok ? 'oklch(0.5 0.16 145)' : 'oklch(0.52 0.19 10)' }}>{a.ok ? 'Sukses' : 'Gagal'}</span>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 24px' }}>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-1)', marginBottom: 16 }}>Status Sistem</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {SYS_STATUS.map(s => (
              <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 14, borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{s.label}</span>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: s.color }}>{s.value}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Versi Sistem</span>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: ACCENT }}>v1.0.0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
