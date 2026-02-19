import { motion } from 'framer-motion'
import { Coins } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Avatar } from '@/components/ui/Avatar'
import { yunikTransactions } from '@/data/yuniks'

const typeColors: Record<string, string> = {
  attendance: '#10B981',
  activity: '#4A6CF7',
  bonus: '#F59E0B',
}

const typeLabels: Record<string, string> = {
  attendance: 'Посещение',
  activity: 'Активность',
  bonus: 'Бонус',
}

export function YuniksWidget() {
  const recentTransactions = yunikTransactions.slice(0, 6)

  return (
    <Card hover={false} style={{ height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B', fontFamily: 'var(--font-heading)', margin: 0 }}>
          Мои юники
        </h3>
        <span style={{ fontSize: '13px', color: '#4A6CF7', fontWeight: 600, cursor: 'pointer' }}>
          Все начисления
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {recentTransactions.map((tx, i) => {
          const color = typeColors[tx.type] || '#4A6CF7'

          return (
            <motion.div
              key={tx.id}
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
              <Avatar initials={tx.studentAvatar} size="sm" color={color} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: '13px', color: '#1E293B', margin: '0 0 4px 0', lineHeight: 1.4 }}>
                  <span style={{ fontWeight: 700 }}>{tx.reason}</span>
                </p>
                <p style={{ fontSize: '12px', color: '#64748B', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {tx.groupName} · {typeLabels[tx.type]}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                <span style={{ fontSize: '14px', fontWeight: 700, color }}>+{tx.amount}</span>
                <Coins size={14} color={color} />
                <span style={{ fontSize: '11px', color: '#64748B', whiteSpace: 'nowrap' }}>{tx.date}</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </Card>
  )
}
