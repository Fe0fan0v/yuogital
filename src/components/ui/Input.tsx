import type { InputHTMLAttributes, ReactNode } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  icon?: ReactNode
  error?: string
}

export function Input({ label, icon, error, className = '', ...props }: InputProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {label && (
        <label style={{ fontSize: '14px', fontWeight: 600, color: '#1E293B' }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {icon && (
          <span style={{
            position: 'absolute',
            left: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#64748B',
            display: 'flex',
            alignItems: 'center',
          }}>
            {icon}
          </span>
        )}
        <input
          style={{
            width: '100%',
            padding: icon ? '14px 16px 14px 44px' : '14px 16px',
            borderRadius: '12px',
            backgroundColor: '#F8FAFC',
            border: error ? '2px solid #EF4444' : '2px solid #E2E8F0',
            color: '#1E293B',
            fontSize: '14px',
            fontWeight: 500,
            fontFamily: 'var(--font-body)',
            outline: 'none',
            transition: 'border-color 0.2s, box-shadow 0.2s',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = error ? '#EF4444' : '#4A6CF7'
            e.currentTarget.style.boxShadow = error
              ? '0 0 0 3px rgba(239,68,68,0.15)'
              : '0 0 0 3px rgba(74,108,247,0.15)'
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = error ? '#EF4444' : '#E2E8F0'
            e.currentTarget.style.boxShadow = 'none'
          }}
          className={className}
          {...props}
        />
      </div>
      {error && (
        <span style={{ fontSize: '12px', color: '#EF4444', fontWeight: 500 }}>
          {error}
        </span>
      )}
    </div>
  )
}
