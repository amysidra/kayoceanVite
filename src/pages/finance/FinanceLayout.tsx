import { useState } from 'react'
import Topbar from '../../components/Topbar'
import Dashboard from './Dashboard'
import InvoiceMasuk from './InvoiceMasuk'
import InvoiceKeluar from './InvoiceKeluar'
import Pembayaran from './Pembayaran'
import Laporan from './Laporan'

type PageId = 'dashboard' | 'inv-masuk' | 'inv-keluar' | 'pembayaran' | 'laporan'

const ACCENT      = 'oklch(0.52 0.15 220)'
const ACCENT_SOFT = 'oklch(0.52 0.15 220 / 0.10)'

const SI = (size = 18) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none' as const,
  stroke: 'currentColor', strokeWidth: 1.6,
  strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
})

const NAV_ITEMS = [
  { id: 'dashboard'  as PageId, label: 'Dashboard',      icon: <svg {...SI()}><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg> },
  { id: 'inv-masuk'  as PageId, label: 'Invoice Masuk',  badge: 12, icon: <svg {...SI()}><path d="M5 3h11l3 3v15H5z"/><path d="M16 3v3h3"/><polyline points="8 13 10 15 14 11"/></svg> },
  { id: 'inv-keluar' as PageId, label: 'Invoice Keluar', badge: 8,  icon: <svg {...SI()}><path d="M5 3h11l3 3v15H5z"/><path d="M16 3v3h3"/><line x1="8" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="16" y2="14"/></svg> },
  { id: 'pembayaran' as PageId, label: 'Pembayaran',     icon: <svg {...SI()}><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg> },
  { id: 'laporan'    as PageId, label: 'Laporan',        icon: <svg {...SI()}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg> },
]

const LogoutIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>

const PAGE_META: Record<PageId, { section: string; subtitle: string; showPeriod?: boolean }> = {
  'dashboard':  { section: 'Finance · Dashboard',     subtitle: 'Selamat pagi, Sari', showPeriod: true },
  'inv-masuk':  { section: 'Finance · Invoice',       subtitle: 'Invoice Masuk (Vendor)' },
  'inv-keluar': { section: 'Finance · Invoice',       subtitle: 'Invoice Keluar (Customer)' },
  'pembayaran': { section: 'Finance · Pembayaran',    subtitle: 'Riwayat Pembayaran' },
  'laporan':    { section: 'Finance · Laporan',       subtitle: 'Laporan Keuangan' },
}

interface Props { onBack: () => void }

function Sidebar({ active, onSelect, onBack }: { active: PageId; onSelect: (id: PageId) => void; onBack: () => void }) {
  return (
    <aside style={{ width: 232, flexShrink: 0, background: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', padding: '20px 14px', height: '100%' }}>
      <div style={{ padding: '6px 8px 24px' }}>
        <img src="/logo_kay.png" alt="KayOcean" style={{ height: 38, width: 'auto', display: 'block' }} />
      </div>
      <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-3)', letterSpacing: 1.2, textTransform: 'uppercase', padding: '4px 10px 8px' }}>Finance</div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV_ITEMS.map(n => {
          const on = n.id === active
          return (
            <button key={n.id} onClick={() => onSelect(n.id)} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '8px 10px', border: 0, background: on ? ACCENT_SOFT : 'transparent', color: on ? ACCENT : 'var(--text-2)', fontSize: 13, fontWeight: on ? 600 : 500, fontFamily: 'inherit', borderRadius: 7, cursor: 'pointer', textAlign: 'left', transition: 'background 0.12s,color 0.12s' }}
              onMouseEnter={e => { if (!on) e.currentTarget.style.background = 'var(--bg-2)' }}
              onMouseLeave={e => { if (!on) e.currentTarget.style.background = 'transparent' }}>
              <span style={{ display: 'inline-flex', width: 18, height: 18, alignItems: 'center', justifyContent: 'center' }}>{n.icon}</span>
              <span style={{ flex: 1 }}>{n.label}</span>
              {n.badge != null && (
                <span style={{ fontSize: 10.5, padding: '1px 6px', borderRadius: 4, background: on ? ACCENT : 'var(--bg-2)', color: on ? '#fff' : 'var(--text-3)', fontFamily: 'ui-monospace,monospace', fontWeight: 600 }}>{n.badge}</span>
              )}
            </button>
          )
        })}
      </nav>
      <div style={{ flex: 1 }} />
      <div style={{ margin: '0 4px 12px', padding: 14, borderRadius: 10, background: 'var(--bg-2)', border: '1px solid var(--border)' }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-1)', marginBottom: 4 }}>Butuh bantuan?</div>
        <div style={{ fontSize: 11, color: 'var(--text-3)', lineHeight: 1.5, marginBottom: 10 }}>Hubungi tim IT untuk bantuan akses & masalah sistem.</div>
        <button style={{ width: '100%', height: 30, background: ACCENT, color: '#fff', border: 0, borderRadius: 6, fontSize: 11.5, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>Open ticket</button>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderTop: '1px solid var(--border)', paddingTop: 14 }}>
        <div style={{ width: 32, height: 32, borderRadius: 16, background: `linear-gradient(135deg,${ACCENT},oklch(0.42 0.16 240))`, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600 }}>SD</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text-1)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Sari Dewi</div>
          <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Finance Manager</div>
        </div>
        <button onClick={onBack} title="Logout" style={{ background: 'transparent', border: 0, padding: 4, color: 'var(--text-3)', cursor: 'pointer' }}>{LogoutIcon}</button>
      </div>
    </aside>
  )
}

export default function FinanceLayout({ onBack }: Props) {
  const [active, setActive] = useState<PageId>('dashboard')
  const meta = PAGE_META[active]
  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', overflow: 'hidden' }}>
      <Sidebar active={active} onSelect={setActive} onBack={onBack} />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
        <Topbar section={meta.section} subtitle={meta.subtitle} showPeriod={meta.showPeriod} />
        <div style={{ flex: 1, overflow: 'auto', padding: '24px 32px 40px' }}>
          {active === 'dashboard'  && <Dashboard />}
          {active === 'inv-masuk'  && <InvoiceMasuk />}
          {active === 'inv-keluar' && <InvoiceKeluar />}
          {active === 'pembayaran' && <Pembayaran />}
          {active === 'laporan'    && <Laporan />}
        </div>
      </main>
    </div>
  )
}
