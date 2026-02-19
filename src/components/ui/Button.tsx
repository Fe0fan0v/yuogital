import { motion } from 'framer-motion'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'gradient'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: ReactNode
  icon?: ReactNode
  fullWidth?: boolean
}

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    background: '#4A6CF7',
    color: '#FFFFFF',
    boxShadow: '0 4px 12px rgba(74,108,247,0.3)',
  },
  secondary: {
    background: '#F1F5F9',
    color: '#1E293B',
  },
  ghost: {
    background: 'transparent',
    color: '#64748B',
  },
  gradient: {
    background: 'linear-gradient(135deg, #4A6CF7, #7B61FF)',
    color: '#FFFFFF',
    boxShadow: '0 6px 20px rgba(74,108,247,0.35)',
  },
}

export function Button({
  variant = 'primary',
  children,
  icon,
  fullWidth = false,
  className = '',
  style,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, boxShadow: '0 8px 24px rgba(74,108,247,0.4)' }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding: '14px 24px',
        borderRadius: '12px',
        fontFamily: 'var(--font-body)',
        fontWeight: 600,
        fontSize: '15px',
        border: 'none',
        cursor: 'pointer',
        transition: 'background 0.2s',
        width: fullWidth ? '100%' : undefined,
        ...variantStyles[variant],
        ...style,
      }}
      className={className}
      {...(props as any)}
    >
      {icon && <span style={{ display: 'flex', flexShrink: 0 }}>{icon}</span>}
      {children}
    </motion.button>
  )
}
