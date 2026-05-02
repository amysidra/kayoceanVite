interface TagProps {
  children: React.ReactNode
  color: string
}

export default function Tag({ children, color }: TagProps) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '2px 7px', borderRadius: 4,
      fontSize: 10.5, fontWeight: 600, letterSpacing: 0.4,
      textTransform: 'uppercase' as const,
      background: `color-mix(in oklch, ${color} 12%, transparent)`,
      color,
    }}>
      {children}
    </span>
  )
}
