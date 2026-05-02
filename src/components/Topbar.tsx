import { useState } from 'react'

const SearchIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
const BellIcon = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>

interface TopbarProps {
  section: string
  subtitle: string
  showPeriod?: boolean
}

export default function Topbar({ section, subtitle, showPeriod = true }: TopbarProps) {
  const [period, setPeriod] = useState('30d')
  return (
    <div style={{ display: 'flex', alignItems: 'center', padding: '18px 32px', borderBottom: '1px solid var(--border)', gap: 24, background: 'var(--bg)', flexShrink: 0 }}>
      <div>
        <div style={{ fontSize: 11.5, color: 'var(--text-3)', letterSpacing: 1, textTransform: 'uppercase', fontWeight: 500 }}>{section}</div>
        <div style={{ fontFamily: '"Poppins","Geist",ui-monospace,sans-serif', fontSize: 26, letterSpacing: -0.5, color: 'var(--text-1)', marginTop: 1 }}>{subtitle}</div>
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, height: 36, width: 260, color: 'var(--text-3)' }}>
        {SearchIcon}
        <input placeholder="Cari customer, inquiry…" style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 13, color: 'var(--text-1)' }} />
      </div>
      {showPeriod && (
        <div style={{ display: 'flex', padding: 3, background: 'var(--bg-2)', borderRadius: 8 }}>
          {['7d', '30d', '90d', 'YTD'].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{
              padding: '5px 10px', border: 0, borderRadius: 6, cursor: 'pointer',
              background: period === p ? 'var(--surface)' : 'transparent',
              color: period === p ? 'var(--text-1)' : 'var(--text-3)',
              fontFamily: 'inherit', fontSize: 12, fontWeight: 500,
              boxShadow: period === p ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
              transition: 'all 0.12s',
            }}>
              {p}
            </button>
          ))}
        </div>
      )}
      <button style={{ position: 'relative', width: 36, height: 36, borderRadius: 8, background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-2)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {BellIcon}
        <span style={{ position: 'absolute', top: 7, right: 8, width: 7, height: 7, borderRadius: 4, background: 'oklch(0.6 0.20 30)', border: '1.5px solid var(--surface)' }} />
      </button>
    </div>
  )
}
