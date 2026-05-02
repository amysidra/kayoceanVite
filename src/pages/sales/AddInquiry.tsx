import { useState } from 'react'
import { CUSTOMERS, MARKETERS } from '../../data/mock'

const CheckIcon = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
const XIcon = <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 1l10 10M11 1L1 11"/></svg>

const inputSt: React.CSSProperties = { width: '100%', height: 38, padding: '0 10px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--input-bg)', fontFamily: 'inherit', fontSize: 13.5, color: 'var(--text-1)', outline: 'none' }
const labelSt: React.CSSProperties = { display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-3)', letterSpacing: 0.8, marginBottom: 6 }
const focusIn = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px var(--accent-soft)' }
const focusOut = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label style={labelSt}>{required && <span style={{ color: 'var(--danger)' }}>* </span>}{label}</label>
      {children}
    </div>
  )
}
const TInput = (p: React.InputHTMLAttributes<HTMLInputElement>) => <input {...p} style={inputSt} onFocus={focusIn} onBlur={focusOut} />
const TSelect = ({ children }: { children: React.ReactNode }) => <select style={{ ...inputSt, cursor: 'pointer' }} onFocus={focusIn} onBlur={focusOut}>{children}</select>

function Saved({ onReset }: { onReset: () => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 400, gap: 16 }}>
      <div style={{ width: 56, height: 56, borderRadius: 28, background: 'oklch(0.65 0.15 155 / 0.12)', color: 'oklch(0.5 0.16 155)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{CheckIcon}</div>
      <div style={{ fontFamily: '"Poppins","Geist",sans-serif', fontSize: 28, color: 'var(--text-1)', letterSpacing: -0.4 }}>Inquiry tersimpan!</div>
      <div style={{ fontSize: 13, color: 'var(--text-3)' }}>Inquiry berhasil dicatat dan siap ditindaklanjuti.</div>
      <button onClick={onReset} style={{ marginTop: 8, padding: '10px 24px', background: 'var(--accent)', color: '#fff', border: 0, borderRadius: 8, fontSize: 14, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>Tambah lagi</button>
    </div>
  )
}

export default function AddInquiry() {
  const [saved, setSaved] = useState(false)
  if (saved) return <Saved onReset={() => setSaved(false)} />

  return (
    <div style={{ maxWidth: 860 }}>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-1)' }}>Info</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setSaved(true)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 16px', background: 'var(--success)', color: '#fff', border: 0, borderRadius: 6, fontSize: 12.5, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>
              {CheckIcon} Save
            </button>
            <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: 'var(--danger)', color: '#fff', border: 0, borderRadius: 6, fontSize: 12.5, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>
              {XIcon} Cancel
            </button>
          </div>
        </div>

        <div style={{ padding: '0 24px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'inline-block', padding: '10px 20px', borderBottom: '2px solid var(--accent)', fontSize: 12, fontWeight: 600, color: 'var(--accent)', letterSpacing: 0.4 }}>
            DATA INQUIRY
          </div>
        </div>

        <div style={{ padding: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <Field label="MARKETING">
                <TSelect>
                  <option value="">- Please Select -</option>
                  {MARKETERS.map(m => <option key={m}>{m}</option>)}
                </TSelect>
              </Field>
              <Field label="CUSTOMER NAME" required>
                <TSelect>
                  <option value="">- Please Select -</option>
                  {CUSTOMERS.map(c => <option key={c.id}>{c.name}</option>)}
                </TSelect>
              </Field>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
              <Field label="INCOTERM" required>
                <TSelect>
                  <option value="">- Please Select -</option>
                  {['EXW','FOB','CIF','CFR','DDP','DAP','FCA'].map(t => <option key={t}>{t}</option>)}
                </TSelect>
              </Field>
              <Field label="PORT of LOADING" required><TInput placeholder="Contoh: Surabaya, JKTPJ" /></Field>
              <Field label="PORT of DESTINATION" required><TInput placeholder="Contoh: Singapore, SGSIN" /></Field>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
              <Field label="QTY" required><TInput placeholder="Contoh: 3 x 20ft, 18 ton" /></Field>
              <Field label="COMMODITY" required><TInput placeholder="Contoh: Electronic goods" /></Field>
              <Field label="QUOTATION" required>
                <TSelect>
                  <option value="">- Please Select -</option>
                  <option>BELUM</option>
                  <option>SUDAH</option>
                </TSelect>
              </Field>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
