import type { ReactNode, InputHTMLAttributes, SelectHTMLAttributes } from 'react'

const inputStyle: React.CSSProperties = {
  width: '100%', height: 40, padding: '0 12px',
  border: '1px solid var(--border)', borderRadius: 8,
  background: 'var(--input-bg)', fontFamily: 'inherit',
  fontSize: 14, color: 'var(--text-1)', outline: 'none',
}

const focusIn = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
  e.target.style.borderColor = 'var(--accent)'
  e.target.style.boxShadow = '0 0 0 3px var(--accent-soft)'
}
const focusOut = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
  e.target.style.borderColor = 'var(--border)'
  e.target.style.boxShadow = 'none'
}

interface LabelProps {
  label: string
  required?: boolean
  children: ReactNode
}

function Field({ label, required, children }: LabelProps) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'var(--text-2)', marginBottom: 6 }}>
        {label}{required && <span style={{ color: 'var(--danger)', marginLeft: 2 }}>*</span>}
      </label>
      {children}
    </div>
  )
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  required?: boolean
}

export function FInput({ label, required, ...props }: InputProps) {
  return (
    <Field label={label} required={required}>
      <input {...props} style={inputStyle} onFocus={focusIn} onBlur={focusOut} />
    </Field>
  )
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  required?: boolean
  children: ReactNode
}

export function FSelect({ label, required, children, ...props }: SelectProps) {
  return (
    <Field label={label} required={required}>
      <select {...props} style={{ ...inputStyle, cursor: 'pointer' }} onFocus={focusIn} onBlur={focusOut}>
        {children}
      </select>
    </Field>
  )
}
