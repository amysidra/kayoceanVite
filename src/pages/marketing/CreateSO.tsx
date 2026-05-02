import { useState } from 'react'

const ALL_CLIENTS = [
  'PT Samudera Berkat','CV Nusantara Trans','PT Maju Bersama','PT Bahari Mandiri',
  'CV Tirta Jaya','PT Lautan Mas','PT Karya Anugerah','CV Mitra Bahari',
  'PT Nusa Indah','CV Global Trans',
]

const IS: React.CSSProperties = {
  width: '100%', height: 40, padding: '0 12px',
  border: '1px solid var(--border)', borderRadius: 8,
  background: 'var(--surface)', fontFamily: 'inherit', fontSize: 14,
  color: 'var(--text-1)', outline: 'none',
}

function fi(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) {
  e.target.style.borderColor = 'oklch(0.52 0.19 50)'; e.target.style.boxShadow = '0 0 0 3px oklch(0.52 0.19 50 / 0.12)'
}
function fo(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) {
  e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'
}

function FL({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--text-2)', marginBottom: 7 }}>
        {label}{required && <span style={{ color: 'oklch(0.55 0.20 25)', marginLeft: 2 }}>*</span>}
      </label>
      {children}
    </div>
  )
}

const CheckIcon = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
const EyeIcon   = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
const CalIcon   = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>

export default function CreateSO() {
  const [done, setDone] = useState(false)
  const [showPw, setShowPw] = useState(false)

  if (done) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 400, gap: 16 }}>
      <div style={{ width: 56, height: 56, borderRadius: 28, background: 'oklch(0.65 0.15 155 / 0.12)', color: 'oklch(0.5 0.16 155)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {CheckIcon}
      </div>
      <div style={{ fontFamily: '"Poppins","Geist",sans-serif', fontSize: 28, color: 'var(--text-1)', letterSpacing: -0.4 }}>Sales Order dibuat!</div>
      <div style={{ fontSize: 13, color: 'var(--text-3)' }}>Sales Order berhasil dikirim untuk diproses.</div>
      <button onClick={() => setDone(false)} style={{ marginTop: 8, padding: '10px 24px', background: 'oklch(0.52 0.19 50)', color: '#fff', border: 0, borderRadius: 8, fontSize: 14, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>
        Buat lagi
      </button>
    </div>
  )

  return (
    <div style={{ maxWidth: 560 }}>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-1)' }}>Create Sales Order</div>
        </div>

        <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <FL label="Client" required>
            <div style={{ display: 'flex', gap: 8 }}>
              <select style={{ ...IS, flex: 1, color: 'var(--text-3)', cursor: 'pointer' }} onFocus={fi} onBlur={fo}>
                <option value="">Pilih client…</option>
                {ALL_CLIENTS.map(c => <option key={c}>{c}</option>)}
              </select>
              <button style={{ width: 40, height: 40, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-2)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-2)', flexShrink: 0 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="5" width="22" height="14" rx="3"/><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/>
                </svg>
              </button>
            </div>
          </FL>

          <FL label="Sequence Number">
            <select style={{ ...IS, cursor: 'pointer' }} onFocus={fi} onBlur={fo}>
              <option>SO - Domestic</option>
              <option>SO - International</option>
            </select>
          </FL>

          <FL label="Sales Order Date">
            <div style={{ display: 'flex' }}>
              <input type="date" defaultValue="2026-05-03" style={{ ...IS, flex: 1, borderRadius: '8px 0 0 8px', borderRight: 'none' }} onFocus={fi} onBlur={fo} />
              <button style={{ width: 40, height: 40, border: '1px solid var(--border)', borderRadius: '0 8px 8px 0', background: 'var(--bg-2)', color: 'var(--text-2)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {CalIcon}
              </button>
            </div>
          </FL>

          <FL label="Sales Order PDF password (optional)">
            <div style={{ position: 'relative' }}>
              <input type={showPw ? 'text' : 'password'} style={{ ...IS, paddingRight: 44 }} onFocus={fi} onBlur={fo} />
              <button onClick={() => setShowPw(p => !p)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 0, color: 'var(--text-3)', cursor: 'pointer', padding: 0 }}>
                {EyeIcon}
              </button>
            </div>
          </FL>
        </div>

        <div style={{ padding: '0 24px 24px', display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button onClick={() => setDone(true)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 22px', background: 'oklch(0.5 0.16 145)', color: '#fff', border: 0, borderRadius: 8, fontSize: 13.5, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>
            {CheckIcon} Submit
          </button>
          <button onClick={() => setDone(false)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 18px', background: 'oklch(0.55 0.20 25)', color: '#fff', border: 0, borderRadius: 8, fontSize: 13.5, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 1l10 10M11 1L1 11"/></svg> Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
