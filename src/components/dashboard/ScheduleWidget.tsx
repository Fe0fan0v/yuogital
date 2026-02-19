import { motion } from 'framer-motion'
import { Clock, MapPin } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { schedule } from '@/data/schedule'

const typeLabels: Record<string, string> = {
  lesson: 'Урок',
  workshop: 'Мастер-класс',
  consultation: 'Консультация',
  meeting: 'Собрание',
}

export function ScheduleWidget() {
  const todaySchedule = schedule.slice(0, 5)

  return (
    <Card hover={false} style={{ height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B', fontFamily: 'var(--font-heading)', margin: 0 }}>
          Расписание на сегодня
        </h3>
        <span style={{ fontSize: '12px', color: '#64748B', fontWeight: 500 }}>
          {todaySchedule.length} занятий
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {todaySchedule.map((entry, i) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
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
              backgroundColor: entry.color,
              flexShrink: 0,
              alignSelf: 'stretch',
            }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
                <p style={{ fontSize: '14px', fontWeight: 700, color: '#1E293B', margin: 0 }}>
                  {entry.title}
                </p>
                <Badge color={entry.color}>{typeLabels[entry.type]}</Badge>
              </div>
              {entry.groupName && (
                <p style={{ fontSize: '12px', color: '#94A3B8', margin: '0 0 4px 0' }}>
                  {entry.groupName}
                </p>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '12px', color: '#64748B' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={12} />
                  {entry.time} · {entry.duration}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={12} />
                  {entry.room}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  )
}
