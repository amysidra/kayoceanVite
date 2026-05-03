import { useState, useEffect } from 'react'
import Tag from '../../components/Tag'

const ACCENT = 'oklch(0.52 0.18 180)'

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

const PENGIRIMAN_AKTIF = [
  { no: 'SO-2024-047', rute: 'Jakarta → Surabaya',  mode: 'Trucking', kendaraan: 'B 1234 AB',  eta: '4 Mei 2025',  status: 'Dalam Perjalanan' },
  { no: 'SO-2024-046', rute: 'Jakarta → Semarang',  mode: 'Trucking', kendaraan: 'B 8812 ZZ',  eta: '4 Mei 2025',  status: 'Muat Barang'      },
]

const RIWAYAT = [
  { no: 'SO-2024-045', rute: 'Jakarta → Surabaya',  tgl: '1 Mei 2025',  nilai: 'Rp 15.750.000', status: 'Terkirim' },
  { no: 'SO-2024-038', rute: 'Jakarta → Bali',       tgl: '28 Apr 2025', nilai: 'Rp 5.900.000',  status: 'Terkirim' },
  { no: 'SO-2024-029', rute: 'Jakarta → Makassar',   tgl: '18 Apr 2025', nilai: 'Rp 8.200.000',  status: 'Terkirim' },
  { no: 'SO-2024-021', rute: 'Surabaya → Makassar',  tgl: '5 Apr 2025',  nilai: 'Rp 6.400.000',  status: 'Terkirim' },
]

const STATUS_COLOR: Record<string, string> = {
  'Dalam Perjalanan': ACCENT,
  'Muat Barang':      'oklch(0.52 0.19 50)',
  'Terkirim':         'oklch(0.5 0.16 145)',
  'Menunggu':         ACCENT,
}

const INVOICE_STATUS = [
  { label: 'Menunggu Bayar', count: 1, color: ACCENT },
  { label: 'Lunas',          count: 3, color: 'oklch(0.5 0.16 145)' },
]

export default function Dashboard() {
  const p0 = useMountProgress(0, 500)
  const p1 = useMountProgress(150, 600)

  const KPIS = [
    { label: 'Pengiriman Aktif',   value: 2,  sub: 'sedang berjalan',         color: ACCENT },
    { label: 'Invoice Belum Bayar',value: 1,  sub: 'jatuh tempo 14 Mei',      color: 'oklch(0.52 0.19 50)' },
    { label: 'Total Pengiriman',   value: 18, sub: 'sejak Jan 2024',           color: 'var(--text-1)' },
    { label: 'Pengiriman Selesai', value: 16, sub: 'on-time rate 94%',         color: 'oklch(0.5 0.16 145)' },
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
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-1)' }}>Pengiriman Aktif</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>Sedang dalam proses pengiriman</div>
          </div>
          {PENGIRIMAN_AKTIF.length === 0 ? (
            <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>Tidak ada pengiriman aktif</div>
          ) : PENGIRIMAN_AKTIF.map((p, i) => (
            <div key={p.no} style={{ padding: '16px 20px', borderBottom: i < PENGIRIMAN_AKTIF.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <span style={{ fontSize: 12, fontFamily: 'ui-monospace,monospace', color: ACCENT, fontWeight: 600 }}>{p.no}</span>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-1)', marginTop: 2 }}>{p.rute}</div>
                </div>
                <Tag color={STATUS_COLOR[p.status] ?? ACCENT}>{p.status}</Tag>
              </div>
              <div style={{ display: 'flex', gap: 24 }}>
                <div>
                  <div style={{ fontSize: 10.5, color: 'var(--text-3)', marginBottom: 2 }}>Mode</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-2)' }}>{p.mode}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10.5, color: 'var(--text-3)', marginBottom: 2 }}>Kendaraan</div>
                  <div style={{ fontSize: 12.5, fontFamily: 'ui-monospace,monospace', color: 'var(--text-2)' }}>{p.kendaraan}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10.5, color: 'var(--text-3)', marginBottom: 2 }}>Estimasi Tiba</div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: ACCENT }}>{p.eta}</div>
                </div>
              </div>
              <div style={{ marginTop: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 10.5, color: 'var(--text-3)' }}>Progress</span>
                  <span style={{ fontSize: 10.5, color: ACCENT, fontWeight: 600 }}>{p.status === 'Muat Barang' ? '20%' : '65%'}</span>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: 'var(--bg-2)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(p.status === 'Muat Barang' ? 20 : 65) * p1}%`, background: `linear-gradient(90deg, ${ACCENT}, oklch(0.42 0.20 200))`, borderRadius: 3 }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 24px' }}>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-1)', marginBottom: 20 }}>Status Invoice</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {INVOICE_STATUS.map(s => (
              <div key={s.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: 'var(--text-2)' }}>{s.label}</span>
                  <span style={{ fontSize: 14, fontWeight: 600, color: s.color }}>{s.count}</span>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: 'var(--bg-2)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(s.count / 4) * 100 * p1}%`, background: s.color, borderRadius: 3 }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
            <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 6 }}>Total Transaksi YTD</div>
            <div style={{ fontSize: 22, fontWeight: 400, fontFamily: '"Poppins",sans-serif', color: ACCENT }}>Rp 87,4 jt</div>
          </div>
        </div>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-1)' }}>Riwayat Pengiriman</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>Pengiriman yang sudah selesai</div>
        </div>
        {RIWAYAT.map((r, i) => (
          <div key={r.no} style={{ display: 'grid', gridTemplateColumns: '130px 1fr 130px 160px 100px', gap: '8px 16px', padding: '13px 20px', borderBottom: i < RIWAYAT.length - 1 ? '1px solid var(--border)' : 'none', alignItems: 'center' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <span style={{ fontSize: 12, fontFamily: 'ui-monospace,monospace', color: ACCENT, fontWeight: 600 }}>{r.no}</span>
            <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-1)' }}>{r.rute}</span>
            <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{r.tgl}</span>
            <span style={{ fontSize: 13, fontFamily: 'ui-monospace,monospace', fontWeight: 500, color: 'var(--text-1)' }}>{r.nilai}</span>
            <Tag color={STATUS_COLOR[r.status] ?? ACCENT}>{r.status}</Tag>
          </div>
        ))}
      </div>
    </div>
  )
}
