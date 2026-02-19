import { Search, Bell } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { Avatar } from '@/components/ui/Avatar'
import { roleColors } from '@/types/user'

interface TopHeaderProps {
  title: string
  collapsed: boolean
}

export function TopHeader({ title, collapsed }: TopHeaderProps) {
  const { user } = useAuth()

  return (
    <header
      style={{
        height: '68px',
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #E2E8F0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 32px',
        position: 'sticky',
        top: 0,
        zIndex: 20,
        marginLeft: collapsed ? 80 : 256,
        transition: 'margin-left 0.3s ease',
      }}
    >
      <h1 style={{
        fontSize: '20px',
        fontWeight: 700,
        color: '#1E293B',
        fontFamily: 'var(--font-heading)',
        margin: 0,
      }}>
        {title}
      </h1>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Search */}
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
          <input
            type="text"
            placeholder="Поиск..."
            style={{
              paddingLeft: '38px',
              paddingRight: '16px',
              paddingTop: '9px',
              paddingBottom: '9px',
              borderRadius: '12px',
              background: '#F8FAFC',
              border: '1px solid #E2E8F0',
              fontSize: '14px',
              color: '#1E293B',
              width: '240px',
              outline: 'none',
              fontFamily: 'var(--font-body)',
            }}
          />
        </div>

        {/* Notifications */}
        <button style={{
          position: 'relative', padding: '8px', borderRadius: '12px',
          background: 'none', border: 'none', cursor: 'pointer',
        }}>
          <Bell size={20} color="#64748B" />
          <span style={{
            position: 'absolute', top: '6px', right: '6px',
            width: '8px', height: '8px', borderRadius: '50%',
            background: '#EF4444',
          }} />
        </button>

        {user && (
          <Avatar initials={user.avatar} size="sm" color={roleColors[user.role]} />
        )}
      </div>
    </header>
  )
}
