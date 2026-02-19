import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  color?: string
}

export function Badge({ children, color = '#4A6CF7' }: BadgeProps) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 10px',
        borderRadius: '8px',
        fontSize: '11px',
        fontWeight: 600,
        backgroundColor: `${color}18`,
        color: color,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  )
}
