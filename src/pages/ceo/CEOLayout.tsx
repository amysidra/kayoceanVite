import { useState } from 'react'
import Topbar from '../../components/Topbar'
import Dashboard from './Dashboard'

type PageId = 'dashboard'

const ACCENT      = 'oklch(0.40 0.10 260)'
const ACCENT_SOFT = 'oklch(0.40 0.10 260 / 0.10)'

const SI = (size = 18) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none' as const,
  stroke: 'currentColor', strokeWidth: 1.6,
  strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
})

const NAV_ITEMS = [
  { id: 'dashboard' as PageId, label: 'Executive Dashboard', icon: <svg {...SI()}><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg> },
]

const LogoutIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>

const PAGE_META: Record<PageId, { section: string; subtitle: string; showPeriod?: boolean }> = {
  'dashboard': { section: 'CEO · Executive Overview', subtitle: 'Selamat pagi, Sigit', showPeriod: true },
}

interface Props { onBack: () => void }

function Sidebar({ active, onSelect, onBack }: { active: PageId; onSelect: (id: PageId) => void; onBack: () => void }) {
  return (
    <aside style={{ width: 232, flexShrink: 0, background: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', padding: '20px 14px', height: '100%' }}>
      <div style={{ padding: '6px 8px 24px' }}>
        <img src="/logo_kay.png" alt="KayOcean" style={{ height: 38, width: 'auto', display: 'block' }} />
      </div>
      <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-3)', letterSpacing: 1.2, textTransform: 'uppercase', padding: '4px 10px 8px' }}>Executive</div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV_ITEMS.map(n => {
          const on = n.id === active
          return (
            <button key={n.id} onClick={() => onSelect(n.id)} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '8px 10px', border: 0, background: on ? ACCENT_SOFT : 'transparent', color: on ? ACCENT : 'var(--text-2)', fontSize: 13, fontWeight: on ? 600 : 500, fontFamily: 'inherit', borderRadius: 7, cursor: 'pointer', textAlign: 'left', transition: 'background 0.12s,color 0.12s' }}
              onMouseEnter={e => { if (!on) e.currentTarget.style.background = 'var(--bg-2)' }}
              onMouseLeave={e => { if (!on) e.currentTarget.style.background = 'transparent' }}>
              <span style={{ display: 'inline-flex', width: 18, height: 18, alignItems: 'center', justifyContent: 'center' }}>{n.icon}</span>
              <span style={{ flex: 1 }}>{n.label}</span>
            </button>
          )
        })}
      </nav>

      <div style={{ flex: 1 }} />

      <div style={{ margin: '0 4px 16px', padding: '14px', borderRadius: 10, background: `oklch(0.40 0.10 260 / 0.07)`, border: `1px solid oklch(0.40 0.10 260 / 0.20)` }}>
        <div style={{ fontSize: 11, color: ACCENT, fontWeight: 600, marginBottom: 6, letterSpacing: 0.3 }}>KayOcean v1.0</div>
        <div style={{ fontSize: 11, color: 'var(--text-3)', lineHeight: 1.6 }}>April 2025 — Data diperbarui real-time dari semua divisi.</div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderTop: '1px solid var(--border)', paddingTop: 14 }}>
        <div style={{ width: 32, height: 32, borderRadius: 16, background: `linear-gradient(135deg,${ACCENT},oklch(0.30 0.12 280))`, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700 }}>S</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text-1)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Sigit</div>
          <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Chief Executive Officer</div>
        </div>
        <button onClick={onBack} title="Logout" style={{ background: 'transparent', border: 0, padding: 4, color: 'var(--text-3)', cursor: 'pointer' }}>{LogoutIcon}</button>
      </div>
    </aside>
  )
}

export default function CEOLayout({ onBack }: Props) {
  const [active, setActive] = useState<PageId>('dashboard')
  const meta = PAGE_META[active]
  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', overflow: 'hidden' }}>
      <Sidebar active={active} onSelect={setActive} onBack={onBack} />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
        <Topbar section={meta.section} subtitle={meta.subtitle} showPeriod={meta.showPeriod} />
        <div style={{ flex: 1, overflow: 'auto', padding: '24px 32px 40px' }}>
          {active === 'dashboard' && <Dashboard />}
        </div>
      </main>
    </div>
  )
}
