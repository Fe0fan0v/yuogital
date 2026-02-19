import { motion } from 'framer-motion'
import type { ReactNode, CSSProperties } from 'react'

interface CardProps {
  children: ReactNode
  gradient?: boolean
  gradientStyle?: string
  hover?: boolean
  style?: CSSProperties
}

export function Card({
  children,
  gradient = false,
  gradientStyle,
  hover = true,
  style,
}: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, boxShadow: '0 12px 28px rgba(74,108,247,0.14)' } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{
        borderRadius: '16px',
        padding: '24px',
        background: gradient && gradientStyle ? gradientStyle : '#FFFFFF',
        border: gradient ? 'none' : '1px solid #E2E8F0',
        color: gradient ? '#FFFFFF' : undefined,
        ...style,
      }}
    >
      {children}
    </motion.div>
  )
}
