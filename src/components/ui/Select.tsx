import type { SelectHTMLAttributes, ReactNode } from 'react'

interface SelectOption {
  value: string
  label: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  icon?: ReactNode
  options: SelectOption[]
  placeholder?: string
}

export function Select({ label, icon, options, placeholder, className = '', ...props }: SelectProps) {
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
        <select
          style={{
            width: '100%',
            padding: icon ? '14px 40px 14px 44px' : '14px 40px 14px 16px',
            borderRadius: '12px',
            backgroundColor: '#F8FAFC',
            border: '2px solid #E2E8F0',
            color: '#1E293B',
            fontSize: '14px',
            fontWeight: 500,
            fontFamily: 'var(--font-body)',
            outline: 'none',
            appearance: 'none',
            cursor: 'pointer',
            transition: 'border-color 0.2s, box-shadow 0.2s',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = '#4A6CF7'
            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(74,108,247,0.15)'
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = '#E2E8F0'
            e.currentTarget.style.boxShadow = 'none'
          }}
          className={className}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span style={{
          position: 'absolute',
          right: '14px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: '#64748B',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
        }}>
          <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
            <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </div>
    </div>
  )
}
