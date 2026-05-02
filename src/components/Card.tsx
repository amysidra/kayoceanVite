import type { CSSProperties, ReactNode } from 'react'

interface CardProps {
  title?: string
  subtitle?: string
  action?: ReactNode
  children: ReactNode
  padding?: number
  style?: CSSProperties
}

export default function Card({ title, subtitle, action, children, padding = 24, style }: CardProps) {
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 14, padding, display: 'flex', flexDirection: 'column', ...style,
    }}>
      {(title || subtitle || action) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
          <div>
            {title && <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-1)', letterSpacing: -0.1 }}>{title}</div>}
            {subtitle && <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>{subtitle}</div>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  )
}
