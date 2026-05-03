import { useState, useEffect, useCallback } from 'react'
import type { AppView } from './RolePicker'

// ── Typewriter ────────────────────────────────────────────────────────────────
function useTypewriter(text: string, speed = 35, startDelay = 400) {
  const [displayed, setDisplayed] = useState('')
  useEffect(() => {
    setDisplayed('')
    let i = 0
    const t0 = setTimeout(() => {
      const tick = setInterval(() => {
        i++
        setDisplayed(text.slice(0, i))
        if (i >= text.length) clearInterval(tick)
      }, speed)
      return () => clearInterval(tick)
    }, startDelay)
    return () => clearTimeout(t0)
  }, [text, speed, startDelay])
  return displayed
}

// ── Icons ─────────────────────────────────────────────────────────────────────
const ArrowRight = <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
const EyeOn = <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z"/><circle cx="8" cy="8" r="2"/></svg>
const EyeOff = <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M2 2l12 12M6.5 6.5a2 2 0 0 0 2.8 2.8M4 4.5C2.5 5.7 1 8 1 8s2.5 5 7 5c1.4 0 2.6-.4 3.6-1M14.5 11.5C15.5 10.3 15 8 15 8s-2.5-5-7-5c-.6 0-1.2.1-1.7.2"/></svg>
const CheckSm = <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6.5l2.5 2.5L10 3.5"/></svg>
const GoogleIcon = <svg width="16" height="16" viewBox="0 0 18 18"><path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.71v2.26h2.92C17.66 14 17.64 9.2 17.64 9.2z"/><path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.32A9 9 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.97 10.71a5.41 5.41 0 0 1 0-3.42V4.97H.96a9.003 9.003 0 0 0 0 8.06l3.01-2.32z"/><path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.97l3.01 2.32C4.68 5.16 6.66 3.58 9 3.58z"/></svg>

// ── Quotes ────────────────────────────────────────────────────────────────────
const QUOTES = [
  { text: ' Visibility from quay to quay. We finally retired three spreadsheets and a whiteboard.', author: 'Sigit', role: 'CEO Kay Ocean', initials: 'S' },
  { text: ' Real-time vessel tracking changed everything. We always know where every container is.', author: 'Budi Santoso', role: 'Head of Operations', initials: 'BS' },
  { text: ' Port coordination that took hours of calls now happens in minutes on one screen.', author: 'Renata Hartono', role: 'Operations Manager', initials: 'RH' },
  { text: ' Every manifest, every ETA, every agent update in one place. No more chaos.', author: 'Ahmad Fauzi', role: 'Logistics Director', initials: 'AF' },
]

// ── Roles ─────────────────────────────────────────────────────────────────────
const ROLES = [
  { id: 'sales'     as AppView, label: 'Sales',     desc: 'Leads, customer & inquiry',      color: 'oklch(0.45 0.18 270)', ready: true  },
  { id: 'marketing' as AppView, label: 'Marketing',  desc: 'Quotation, follow up & deal',    color: 'oklch(0.5 0.18 200)',  ready: true  },
  { id: 'cso'       as AppView, label: 'CSO',        desc: 'Operational execution',          color: 'oklch(0.52 0.19 10)',  ready: true  },
  { id: 'finance'   as AppView, label: 'Finance',    desc: 'Invoice, billing & laporan',     color: 'oklch(0.52 0.15 220)', ready: true  },
  { id: 'trucking'  as AppView, label: 'Trucking',   desc: 'Fleet, rute & delivery',         color: 'oklch(0.50 0.17 155)', ready: true  },
  { id: 'ceo'       as AppView, label: 'CEO',        desc: 'Executive overview & analytics', color: 'oklch(0.40 0.10 260)', ready: true  },
  { id: 'admin'     as AppView, label: 'Admin',      desc: 'System & user management',       color: 'oklch(0.55 0.18 260)', ready: true  },
  { id: 'customer'  as AppView, label: 'Customer',   desc: 'Portal pengiriman & invoice',     color: 'oklch(0.52 0.18 180)', ready: true  },
]

// ── Role Dialog ───────────────────────────────────────────────────────────────
function RoleDialog({ onSelect, onClose }: { onSelect: (id: AppView) => void; onClose: () => void }) {
  return (
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      onClick={onClose}
    >
      <div
        style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: '28px 28px 24px', width: 480, maxWidth: 'calc(100vw - 32px)', boxShadow: '0 24px 80px rgba(0,0,0,0.18)', position: 'relative', animation: 'fadeIn 0.2s ease-out' }}
        onClick={e => e.stopPropagation()}
      >
        <style>{`@keyframes fadeIn { from { opacity:0; transform:translateY(4px) } to { opacity:1; transform:translateY(0) } }`}</style>
        <button onClick={onClose} style={{ position: 'absolute', top: 14, right: 14, width: 28, height: 28, borderRadius: 14, border: '1px solid var(--border)', background: 'transparent', cursor: 'pointer', color: 'var(--text-3)', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'inherit' }}>×</button>
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-1)', marginBottom: 4 }}>Masuk sebagai siapa?</div>
          <div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>Pilih role untuk membuka dashboard masing-masing</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {ROLES.map(role => (
            <RoleCard key={role.id} role={role} onSelect={id => { if (role.ready) onSelect(id as AppView) }} />
          ))}
        </div>
      </div>
    </div>
  )
}

function RoleCard({ role, onSelect }: { role: typeof ROLES[0]; onSelect: (id: string) => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={() => role.ready && onSelect(role.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ background: hovered && role.ready ? 'var(--bg)' : 'transparent', border: `1px solid ${hovered && role.ready ? role.color : 'var(--border)'}`, borderRadius: 10, padding: '13px 15px', cursor: role.ready ? 'pointer' : 'not-allowed', textAlign: 'left', fontFamily: 'inherit', boxShadow: hovered && role.ready ? `0 0 0 3px color-mix(in oklch, ${role.color} 15%, transparent)` : 'none', transition: 'all 0.15s', opacity: role.ready ? 1 : 0.45 }}
    >
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-1)', marginBottom: 3 }}>
        {role.label}
        {!role.ready && <span style={{ marginLeft: 6, fontSize: 9.5, fontWeight: 600, padding: '1px 5px', borderRadius: 3, background: 'var(--bg-2)', color: 'var(--text-3)', verticalAlign: 'middle' }}>SOON</span>}
      </div>
      <div style={{ fontSize: 11.5, color: 'var(--text-3)', lineHeight: 1.4 }}>{role.desc}</div>
    </button>
  )
}

// ── Login Page ────────────────────────────────────────────────────────────────
interface LoginProps {
  onLogin: (role: AppView) => void
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [showPw, setShowPw]     = useState(false)
  const [loading, setLoading]   = useState(false)
  const [showRoles, setShowRoles] = useState(false)
  const [quoteIdx, setQuoteIdx] = useState(0)
  const [quoteOpacity, setQuoteOpacity] = useState(1)

  const quote = QUOTES[quoteIdx]
  const quoteBody = useTypewriter(quote.text, 35, 400)
  const isDone = quoteBody.length > 0 && quoteBody === quote.text

  useEffect(() => {
    if (!isDone) return
    const fadeOut = setTimeout(() => setQuoteOpacity(0), 2500)
    const swap    = setTimeout(() => { setQuoteOpacity(1); setQuoteIdx(i => (i + 1) % QUOTES.length) }, 3000)
    return () => { clearTimeout(fadeOut); clearTimeout(swap) }
  }, [isDone, quoteIdx])

  const handleSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setShowRoles(true) }, 800)
  }, [])

  // Grid background style
  const gridBg: React.CSSProperties = {
    position: 'fixed', inset: 0, zIndex: 0,
    backgroundImage: `
      linear-gradient(var(--border) 1px, transparent 1px),
      linear-gradient(90deg, var(--border) 1px, transparent 1px)
    `,
    backgroundSize: '52px 52px',
    opacity: 0.6,
    pointerEvents: 'none',
  }

  return (
    <div style={{ width: '100vw', height: '100vh', background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>
      {/* Grid background */}
      <div style={gridBg} />

      {/* Top bar */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '28px 56px' }}>
        <img src="/logo_kay.png" alt="KayOcean" style={{ height: 40, width: 'auto', display: 'block' }} />
        <span style={{ fontSize: 12, color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 6, height: 6, borderRadius: 3, background: 'oklch(0.7 0.16 150)', display: 'inline-block' }} />
          Kay Ocean System V 1.0
        </span>
      </div>

      {/* Main grid: quote left, form right */}
      <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 460px', alignItems: 'center', padding: '0 56px 40px', gap: 64, maxWidth: 1440, margin: '0 auto', height: 'calc(100vh - 100px)' }}>

        {/* Left — rotating quotes */}
        <div style={{ maxWidth: 640, height: 405, display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace', fontSize: 11, color: 'var(--text-3)', letterSpacing: 1.5, padding: '11px 0 28px' }}>
            {'>>'} INTERNAL · STAFF ONLY
          </div>
          <div style={{ flex: 1, overflow: 'hidden', opacity: quoteOpacity, transition: 'opacity 0.5s ease' }}>
            <div style={{ lineHeight: 1.05, letterSpacing: -1.4, color: 'var(--text-1)', fontWeight: 400, fontSize: 51, fontFamily: 'Poppins, sans-serif' }}>
              <span style={{ color: 'var(--accent)', fontStyle: 'italic' }}>"</span>
              {quoteBody}
              <span style={{ display: 'inline-block', width: 3, height: '0.85em', background: 'var(--accent)', marginLeft: 2, verticalAlign: 'text-bottom', opacity: isDone ? 0 : 1, transition: 'opacity 0.3s' }} />
              {isDone && <span style={{ color: 'var(--accent)', fontStyle: 'italic' }}>"</span>}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: quoteOpacity, transition: 'opacity 0.5s ease' }}>
            <div style={{ width: 44, height: 44, borderRadius: 22, background: 'linear-gradient(135deg,oklch(0.7 0.1 200),oklch(0.5 0.13 220))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, color: '#fff', flexShrink: 0 }}>
              {quote.initials}
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-1)' }}>{quote.author}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 1 }}>{quote.role}</div>
            </div>
          </div>
        </div>

        {/* Right — form card */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '32px 32px 28px', boxShadow: '0 1px 3px rgba(0,0,0,0.02), 0 20px 60px rgba(20,40,80,0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-1)' }}>Sign in</div>
            <a href="#" onClick={e => e.preventDefault()} style={{ fontSize: 12, color: 'var(--text-3)', textDecoration: 'none' }}>Need access? →</a>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Email */}
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'var(--text-2)', marginBottom: 6 }}>Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@kayocean.com" autoComplete="email"
                style={{ width: '100%', height: 40, padding: '0 12px', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--input-bg)', fontFamily: 'inherit', fontSize: 14, color: 'var(--text-1)', outline: 'none' }}
                onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px var(--accent-soft)' }}
                onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }}
              />
            </div>

            {/* Password */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-2)' }}>Password</label>
                <a href="#" onClick={e => e.preventDefault()} style={{ fontSize: 12, color: 'var(--accent)', textDecoration: 'none', fontWeight: 500 }}>Forgot password?</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--input-bg)', overflow: 'hidden' }}>
                <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" autoComplete="current-password"
                  style={{ flex: 1, height: 40, padding: '0 12px', border: 0, background: 'transparent', fontFamily: 'inherit', fontSize: 14, color: 'var(--text-1)', outline: 'none' }}
                />
                <button type="button" onClick={() => setShowPw(s => !s)} style={{ width: 40, height: 40, background: 'transparent', border: 0, cursor: 'pointer', color: 'var(--text-3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {showPw ? EyeOff : EyeOn}
                </button>
              </div>
            </div>

            {/* Remember */}
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', userSelect: 'none' }}>
              <span style={{ width: 16, height: 16, borderRadius: 4, border: `1px solid ${remember ? 'var(--accent)' : 'var(--border-strong)'}`, background: remember ? 'var(--accent)' : 'transparent', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff', transition: 'all .12s', flexShrink: 0 }}>
                {remember && CheckSm}
              </span>
              <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }} />
              <span style={{ fontSize: 13, color: 'var(--text-2)' }}>Keep me signed in</span>
            </label>

            {/* Submit */}
            <button type="submit" disabled={loading} style={{ width: '100%', height: 42, background: loading ? 'oklch(0.6 0.12 270)' : 'var(--accent)', color: '#fff', border: 0, borderRadius: 8, fontSize: 14, fontWeight: 600, fontFamily: 'inherit', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'background 0.15s', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
              {loading ? 'Signing in…' : <>{`Sign in`} {ArrowRight}</>}
            </button>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '2px 0' }}>
              <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
              <span style={{ fontSize: 11, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 1 }}>or</span>
              <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            </div>

            {/* Google */}
            <button type="button" onClick={() => setShowRoles(true)} style={{ width: '100%', height: 38, background: 'var(--input-bg)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, fontWeight: 500, color: 'var(--text-1)', fontFamily: 'inherit', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'background 0.15s, border-color 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-2)'; e.currentTarget.style.borderColor = 'var(--border-strong)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--input-bg)'; e.currentTarget.style.borderColor = 'var(--border)' }}>
              {GoogleIcon}<span>Google</span>
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1, display: 'flex', justifyContent: 'space-between', padding: '16px 56px', fontSize: 11.5, color: 'var(--text-3)' }}>
        <span>© 2025 KayOcean Logistics</span>
        <span style={{ display: 'flex', gap: 18 }}>
          {['Status','Privacy','Support'].map(l => <a key={l} href="#" onClick={e => e.preventDefault()} style={{ color: 'inherit', textDecoration: 'none' }}>{l}</a>)}
        </span>
      </div>

      {/* Role dialog */}
      {showRoles && <RoleDialog onSelect={onLogin} onClose={() => setShowRoles(false)} />}
    </div>
  )
}
