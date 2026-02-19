import { motion } from 'framer-motion'
import { Users, Calendar } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { groups } from '@/data/groups'
import type { Group } from '@/types/group'

function GroupCard({ group, index }: { group: Group; index: number }) {
  const daysStr = group.schedule.map(s => s.dayOfWeek).join(', ')

  return (
    <motion.div
      key={group.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '14px',
        padding: '14px',
        borderRadius: '14px',
        background: '#F8FAFC',
      }}
    >
      <div style={{
        width: '4px',
        minHeight: '48px',
        borderRadius: '4px',
        backgroundColor: group.color,
        flexShrink: 0,
        alignSelf: 'stretch',
      }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
          <p style={{ fontSize: '14px', fontWeight: 700, color: '#1E293B', margin: 0 }}>
            {group.name}
          </p>
          <Badge color={group.color}>{group.programTitle}</Badge>
        </div>
        <p style={{ fontSize: '12px', color: '#64748B', margin: '0 0 6px 0' }}>
          {group.teacherName}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '12px', color: '#64748B' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Calendar size={12} />
            {daysStr}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Users size={12} />
            {group.studentIds.length} учеников
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export function GroupsWidget() {
  const displayGroups = groups.slice(0, 5)

  return (
    <Card hover={false} style={{ height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B', fontFamily: 'var(--font-heading)', margin: 0 }}>
          Группы
        </h3>
        <span style={{ fontSize: '13px', color: '#4A6CF7', fontWeight: 600, cursor: 'pointer' }}>
          Все группы
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {displayGroups.map((group, i) => (
          <GroupCard key={group.id} group={group} index={i} />
        ))}
      </div>
    </Card>
  )
}
