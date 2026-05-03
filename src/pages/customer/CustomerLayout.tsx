import { useState } from 'react'
import Topbar from '../../components/Topbar'
import Dashboard from './Dashboard'
import Pengiriman from './Pengiriman'
import Invoice from './Invoice'
import Dokumen from './Dokumen'

type PageId = 'dashboard' | 'pengiriman' | 'invoice' | 'dokumen'

const ACCENT      = 'oklch(0.52 0.18 180)'
const ACCENT_SOFT = 'oklch(0.52 0.18 180 / 0.10)'

const SI = (size = 18) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none' as const,
  stroke: 'currentColor', strokeWidth: 1.6,
  strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
})

const NAV_ITEMS = [
  { id: 'dashboard'  as PageId, label: 'Dashboard',        icon: <svg {...SI()}><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg> },
  { id: 'pengiriman' as PageId, label: 'Pengiriman Saya',  badge: 2, icon: <svg {...SI()}><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 5v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg> },
  { id: 'invoice'    as PageId, label: 'Invoice Saya',     badge: 1, icon: <svg {...SI()}><path d="M5 3h11l3 3v15H5z"/><path d="M16 3v3h3"/><line x1="8" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="16" y2="14"/><line x1="8" y1="18" x2="12" y2="18"/></svg> },
  { id: 'dokumen'    as PageId, label: 'Dokumen',          icon: <svg {...SI()}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg> },
]

const LogoutIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>

const PAGE_META: Record<PageId, { section: string; subtitle: string; showPeriod?: boolean }> = {
  'dashboard':  { section: 'Portal Customer',            subtitle: 'Selamat datang, PT Maju Bersama', showPeriod: true },
  'pengiriman': { section: 'Portal · Pengiriman Saya',   subtitle: 'Status & tracking pengiriman' },
  'invoice':    { section: 'Portal · Invoice',           subtitle: 'Tagihan dari KayOcean' },
  'dokumen':    { section: 'Portal · Dokumen',           subtitle: 'Dokumen pengiriman Anda' },
}

interface Props { onBack: () => void }

function Sidebar({ active, onSelect, onBack }: { active: PageId; onSelect: (id: PageId) => void; onBack: () => void }) {
  return (
    <aside style={{ width: 232, flexShrink: 0, background: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', padding: '20px 14px', height: '100%' }}>
      <div style={{ padding: '6px 8px 24px' }}>
        <img src="/logo_kay.png" alt="KayOcean" style={{ height: 38, width: 'auto', display: 'block' }} />
      </div>
      <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-3)', letterSpacing: 1.2, textTransform: 'uppercase', padding: '4px 10px 8px' }}>Customer Portal</div>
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
      <div style={{ margin: '0 4px 12px', padding: 14, borderRadius: 10, background: `oklch(0.52 0.18 180 / 0.07)`, border: `1px solid oklch(0.52 0.18 180 / 0.20)` }}>
        <div style={{ fontSize: 11, color: ACCENT, fontWeight: 600, marginBottom: 4 }}>Butuh bantuan?</div>
        <div style={{ fontSize: 11, color: 'var(--text-3)', lineHeight: 1.55, marginBottom: 8 }}>Hubungi agen KayOcean kami untuk pertanyaan pengiriman.</div>
        <div style={{ fontSize: 11.5, fontWeight: 600, color: ACCENT }}>+62 21 5555 1234</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderTop: '1px solid var(--border)', paddingTop: 14 }}>
        <div style={{ width: 32, height: 32, borderRadius: 16, background: `linear-gradient(135deg,${ACCENT},oklch(0.42 0.20 200))`, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>PM</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text-1)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>PT Maju Bersama</div>
          <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Kode: MB-001</div>
        </div>
        <button onClick={onBack} title="Logout" style={{ background: 'transparent', border: 0, padding: 4, color: 'var(--text-3)', cursor: 'pointer' }}>{LogoutIcon}</button>
      </div>
    </aside>
  )
}

export default function CustomerLayout({ onBack }: Props) {
  const [active, setActive] = useState<PageId>('dashboard')
  const meta = PAGE_META[active]
  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', overflow: 'hidden' }}>
      <Sidebar active={active} onSelect={setActive} onBack={onBack} />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
        <Topbar section={meta.section} subtitle={meta.subtitle} showPeriod={meta.showPeriod} />
        <div style={{ flex: 1, overflow: 'auto', padding: '24px 32px 40px' }}>
          {active === 'dashboard'  && <Dashboard />}
          {active === 'pengiriman' && <Pengiriman />}
          {active === 'invoice'    && <Invoice />}
          {active === 'dokumen'    && <Dokumen />}
        </div>
      </main>
    </div>
  )
}
