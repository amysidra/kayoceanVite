type PageId = 'dashboard' | 'add-customer' | 'list-customer' | 'add-inquiry' | 'list-inquiry'

interface NavItem {
  id: PageId
  label: string
  icon: React.ReactNode
  badge?: number
}

const SI = (size = 18) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none' as const,
  stroke: 'currentColor', strokeWidth: 1.6,
  strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
})

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard',     label: 'Dashboard',       icon: <svg {...SI()}><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg> },
  { id: 'add-customer',  label: 'Tambah Customer', icon: <svg {...SI()}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg> },
  { id: 'list-customer', label: 'Daftar Customer', icon: <svg {...SI()}><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15 14c2.8 0 5 2.2 5 5"/></svg>, badge: 47 },
  { id: 'add-inquiry',   label: 'Tambah Inquiry',  icon: <svg {...SI()}><path d="M5 3h11l3 3v15H5z"/><path d="M16 3v3h3"/><line x1="12" y1="10" x2="12" y2="16"/><line x1="9" y1="13" x2="15" y2="13"/></svg> },
  { id: 'list-inquiry',  label: 'Daftar Inquiry',  icon: <svg {...SI()}><path d="M5 3h11l3 3v15H5z"/><path d="M16 3v3h3M8 10h8M8 14h8M8 18h5"/></svg>, badge: 23 },
]

const LogoutIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>

interface SidebarProps {
  active: PageId
  onSelect: (id: PageId) => void
  onBack: () => void
}

export default function Sidebar({ active, onSelect, onBack }: SidebarProps) {
  return (
    <aside style={{
      width: 232, flexShrink: 0, background: 'var(--surface)',
      borderRight: '1px solid var(--border)', display: 'flex',
      flexDirection: 'column', padding: '20px 14px', height: '100%',
    }}>
      <div style={{ padding: '6px 8px 24px' }}>
        <img src="/logo_kay.png" alt="KayOcean" style={{ height: 38, width: 'auto', display: 'block' }} />
      </div>

      <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-3)', letterSpacing: 1.2, textTransform: 'uppercase', padding: '4px 10px 8px' }}>
        Sales
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV_ITEMS.map(n => {
          const on = n.id === active
          return (
            <button key={n.id} onClick={() => onSelect(n.id)} style={{
              display: 'flex', alignItems: 'center', gap: 11, padding: '8px 10px',
              border: 0, background: on ? 'var(--accent-soft)' : 'transparent',
              color: on ? 'var(--accent)' : 'var(--text-2)',
              fontSize: 13, fontWeight: on ? 600 : 500, fontFamily: 'inherit',
              borderRadius: 7, cursor: 'pointer', textAlign: 'left',
              transition: 'background 0.12s,color 0.12s',
            }}
            onMouseEnter={e => { if (!on) e.currentTarget.style.background = 'var(--bg-2)' }}
            onMouseLeave={e => { if (!on) e.currentTarget.style.background = 'transparent' }}>
              <span style={{ display: 'inline-flex', width: 18, height: 18, alignItems: 'center', justifyContent: 'center' }}>
                {n.icon}
              </span>
              <span style={{ flex: 1 }}>{n.label}</span>
              {n.badge != null && (
                <span style={{
                  fontSize: 10.5, padding: '1px 6px', borderRadius: 4,
                  background: on ? 'var(--accent)' : 'var(--bg-2)',
                  color: on ? '#fff' : 'var(--text-3)',
                  fontFamily: 'ui-monospace,monospace', fontWeight: 600,
                }}>
                  {n.badge}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      <div style={{ flex: 1 }} />

      <div style={{ margin: '0 4px 12px', padding: 14, borderRadius: 10, background: 'var(--bg-2)', border: '1px solid var(--border)' }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-1)', marginBottom: 4 }}>Butuh bantuan?</div>
        <div style={{ fontSize: 11, color: 'var(--text-3)', lineHeight: 1.5, marginBottom: 10 }}>Hubungi tim IT untuk bantuan akses & masalah sistem.</div>
        <button style={{ width: '100%', height: 30, background: 'var(--accent)', color: '#fff', border: 0, borderRadius: 6, fontSize: 11.5, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>
          Open ticket
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderTop: '1px solid var(--border)', paddingTop: 14 }}>
        <div style={{ width: 32, height: 32, borderRadius: 16, background: 'linear-gradient(135deg,oklch(0.55 0.15 270),oklch(0.4 0.18 290))', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600 }}>
          AS
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text-1)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Andi Saputra</div>
          <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Sales Executive</div>
        </div>
        <button onClick={onBack} title="Logout" style={{ background: 'transparent', border: 0, padding: 4, color: 'var(--text-3)', cursor: 'pointer' }}>
          {LogoutIcon}
        </button>
      </div>
    </aside>
  )
}

export type { PageId }
