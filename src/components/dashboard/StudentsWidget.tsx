import { motion } from 'framer-motion'
import { Coins } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { students } from '@/data/students'

export function StudentsWidget() {
  return (
    <Card hover={false} style={{ height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B', fontFamily: 'var(--font-heading)', margin: 0 }}>
          Ученики
        </h3>
        <span style={{ fontSize: '13px', color: '#4A6CF7', fontWeight: 600, cursor: 'pointer' }}>
          Все ученики
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {students.map((student, i) => (
          <motion.div
            key={student.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '12px 14px',
              borderRadius: '12px',
              transition: 'background 0.15s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#F8FAFC' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
          >
            <Avatar initials={student.avatar} size="md" color="#4A6CF7" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                <p style={{ fontSize: '14px', fontWeight: 700, color: '#1E293B', margin: 0 }}>
                  {student.name}
                </p>
                <Badge color={student.status === 'active' ? '#10B981' : '#64748B'}>
                  {student.status === 'active' ? 'Онлайн' : 'Офлайн'}
                </Badge>
              </div>
              <p style={{ fontSize: '12px', color: '#64748B', margin: 0 }}>
                {student.groupsCount} групп · {student.yuniksBalance} юников
              </p>
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '4px',
              padding: '4px 10px', borderRadius: '8px',
              background: '#FFF7ED', flexShrink: 0,
            }}>
              <Coins size={14} color="#F59E0B" />
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#F59E0B' }}>
                {student.yuniksBalance}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  )
}
