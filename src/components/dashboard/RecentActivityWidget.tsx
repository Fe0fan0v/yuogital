import { motion } from 'framer-motion'
import { BookOpen, FileCheck, Coins, Mail, UserPlus } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Avatar } from '@/components/ui/Avatar'
import { activities } from '@/data/activity'

const typeIcons: Record<string, React.ElementType> = {
  program: BookOpen,
  assignment: FileCheck,
  yunik: Coins,
  message: Mail,
  enrollment: UserPlus,
}

const typeColors: Record<string, string> = {
  program: '#4A6CF7',
  assignment: '#7B61FF',
  yunik: '#F59E0B',
  message: '#00C2FF',
  enrollment: '#10B981',
}

export function RecentActivityWidget() {
  const recentActivities = activities.slice(0, 6)

  return (
    <Card hover={false} style={{ height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B', fontFamily: 'var(--font-heading)', margin: 0 }}>
          Последняя активность
        </h3>
        <span style={{ fontSize: '13px', color: '#4A6CF7', fontWeight: 600, cursor: 'pointer' }}>
          Вся лента
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {recentActivities.map((item, i) => {
          const Icon = typeIcons[item.type] || BookOpen
          const color = typeColors[item.type] || '#4A6CF7'

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '12px 14px',
                borderRadius: '12px',
                transition: 'background 0.15s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#F8FAFC' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
            >
              <Avatar initials={item.avatar} size="sm" color={color} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: '13px', color: '#1E293B', margin: '0 0 4px 0', lineHeight: 1.4 }}>
                  <span style={{ fontWeight: 700 }}>{item.user}</span>{' '}
                  <span style={{ color: '#64748B' }}>{item.action}</span>
                </p>
                <p style={{ fontSize: '12px', color: '#64748B', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.target}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                <Icon size={14} color={color} />
                <span style={{ fontSize: '11px', color: '#64748B', whiteSpace: 'nowrap' }}>{item.time}</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </Card>
  )
}
