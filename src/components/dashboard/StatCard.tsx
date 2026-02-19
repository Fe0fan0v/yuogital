import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface StatCardProps {
  icon: ReactNode
  label: string
  value: string | number
  change?: string
  gradient: string
}

export function StatCard({ icon, label, value, change, gradient }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: '0 12px 28px rgba(74,108,247,0.2)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{
        borderRadius: '18px',
        padding: '24px',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
        background: gradient,
      }}
    >
      <div style={{
        position: 'absolute', top: '10px', right: '10px',
        width: '70px', height: '70px', borderRadius: '50%',
        background: 'rgba(255,255,255,0.1)', filter: 'blur(10px)',
      }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          width: '44px', height: '44px', borderRadius: '14px',
          background: 'rgba(255,255,255,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: '16px',
        }}>
          {icon}
        </div>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '13px', fontWeight: 600, margin: '0 0 6px 0' }}>
          {label}
        </p>
        <p style={{ fontSize: '30px', fontWeight: 800, fontFamily: 'var(--font-heading)', margin: 0, lineHeight: 1 }}>
          {value}
        </p>
        {change && (
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px', fontWeight: 500, margin: '8px 0 0 0' }}>
            {change}
          </p>
        )}
      </div>
    </motion.div>
  )
}
