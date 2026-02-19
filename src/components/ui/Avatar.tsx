interface AvatarProps {
  initials: string
  size?: 'sm' | 'md' | 'lg'
  color?: string
}

const sizes = {
  sm: { width: 34, height: 34, fontSize: 12 },
  md: { width: 42, height: 42, fontSize: 14 },
  lg: { width: 52, height: 52, fontSize: 16 },
}

export function Avatar({ initials, size = 'md', color }: AvatarProps) {
  const s = sizes[size]
  return (
    <div
      style={{
        width: s.width,
        height: s.height,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 700,
        fontSize: s.fontSize,
        color: '#FFFFFF',
        flexShrink: 0,
        background: color || 'linear-gradient(135deg, #4A6CF7, #7B61FF)',
      }}
    >
      {initials}
    </div>
  )
}
