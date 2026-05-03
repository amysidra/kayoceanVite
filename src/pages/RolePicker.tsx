type AppView = 'sales' | 'marketing' | 'cso' | 'trucking' | 'finance' | 'ceo' | 'admin' | 'customer'

interface Role {
  id: AppView
  label: string
  description: string
  color: string
  icon: React.ReactNode
  ready: boolean
}

const ROLES: Role[] = [
  {
    id: 'sales',
    label: 'Sales',
    description: 'Tambah customer, catat inquiry, dan pantau pipeline prospek.',
    color: 'var(--accent)',
    ready: true,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <line x1="19" y1="8" x2="19" y2="14"/>
        <line x1="22" y1="11" x2="16" y2="11"/>
      </svg>
    ),
  },
  {
    id: 'marketing',
    label: 'Marketing',
    description: 'Kelola quotation, follow up inquiry, dan tutup deal bersama customer.',
    color: 'oklch(0.5 0.18 200)',
    ready: true,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
  },
]

interface RolePickerProps {
  onSelect: (view: AppView) => void
  onLogout: () => void
}

export default function RolePicker({ onSelect, onLogout }: RolePickerProps) {
  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: 24, gap: 40 }}>
      {/* Background decoration */}
      <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: 600, height: 600, borderRadius: '50%', background: 'var(--accent-soft)', filter: 'blur(80px)' }} />
      </div>

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 640 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <img src="/logo_kay.png" alt="KayOcean" style={{ height: 44, width: 'auto', display: 'inline-block', marginBottom: 24 }} />
          <div style={{ fontFamily: '"Poppins","Geist",sans-serif', fontSize: 24, fontWeight: 600, color: 'var(--text-1)', marginBottom: 8 }}>
            Pilih Dashboard
          </div>
          <div style={{ fontSize: 14, color: 'var(--text-3)' }}>
            Pilih role Anda untuk melanjutkan
          </div>
        </div>

        {/* Role cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {ROLES.map(role => (
            <button
              key={role.id}
              onClick={() => role.ready && onSelect(role.id)}
              style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 14, padding: 24, cursor: role.ready ? 'pointer' : 'not-allowed',
                textAlign: 'left', fontFamily: 'inherit',
                transition: 'border-color 0.15s, box-shadow 0.15s, transform 0.1s',
                opacity: role.ready ? 1 : 0.5,
              }}
              onMouseEnter={e => { if (role.ready) { e.currentTarget.style.borderColor = role.color; e.currentTarget.style.boxShadow = `0 0 0 3px color-mix(in oklch, ${role.color} 12%, transparent)`; e.currentTarget.style.transform = 'translateY(-2px)' } }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              <div style={{ width: 52, height: 52, borderRadius: 12, background: `color-mix(in oklch, ${role.color} 12%, transparent)`, color: role.color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                {role.icon}
              </div>
              <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-1)', marginBottom: 6 }}>
                {role.label}
                {!role.ready && <span style={{ marginLeft: 8, fontSize: 10.5, fontWeight: 600, padding: '2px 6px', borderRadius: 4, background: 'var(--bg-2)', color: 'var(--text-3)', verticalAlign: 'middle' }}>SOON</span>}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-3)', lineHeight: 1.55 }}>
                {role.description}
              </div>
              {role.ready && (
                <div style={{ marginTop: 16, fontSize: 12.5, fontWeight: 600, color: role.color, display: 'flex', alignItems: 'center', gap: 4 }}>
                  Buka dashboard →
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Logout */}
        <div style={{ textAlign: 'center', marginTop: 28 }}>
          <button onClick={onLogout} style={{ background: 'transparent', border: 0, fontSize: 13, color: 'var(--text-3)', cursor: 'pointer', fontFamily: 'inherit' }}>
            ← Kembali / Logout
          </button>
        </div>
      </div>
    </div>
  )
}

export type { AppView }
