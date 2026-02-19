import { motion } from 'framer-motion'
import { Code, Palette, Bot, Brain, Globe, Box, Languages, Gamepad2, Users, Layers } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { programs } from '@/data/programs'
import type { Program } from '@/types/program'

const iconMap: Record<string, React.ElementType> = {
  Code, Palette, Bot, Brain, Globe, Box, Languages, Gamepad2,
}

function ProgramCard({ program, index }: { program: Program; index: number }) {
  const Icon = iconMap[program.icon] || Code

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -2, boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}
      style={{
        padding: '18px',
        borderRadius: '14px',
        background: '#F8FAFC',
        border: '1px solid transparent',
        cursor: 'pointer',
        transition: 'background 0.2s, border-color 0.2s',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
        <div style={{
          width: '42px', height: '42px', borderRadius: '12px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, backgroundColor: `${program.color}15`,
        }}>
          <Icon size={20} color={program.color} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: '14px', fontWeight: 700, color: '#1E293B', margin: '0 0 4px 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {program.title}
          </p>
          <p style={{ fontSize: '12px', color: '#64748B', margin: 0 }}>
            {program.teacherNames.join(', ')}
          </p>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '14px' }}>
        <Badge color={program.color}>{program.category}</Badge>
        <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '12px', color: '#64748B' }}>
          <Layers size={12} />
          {program.groupsCount} групп
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '12px', color: '#64748B' }}>
          <Users size={12} />
          {program.studentsCount}
        </span>
      </div>
    </motion.div>
  )
}

export function ProgramsWidget() {
  const displayPrograms = programs.slice(0, 6)

  return (
    <Card hover={false} style={{ height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B', fontFamily: 'var(--font-heading)', margin: 0 }}>
          Программы
        </h3>
        <span style={{ fontSize: '13px', color: '#4A6CF7', fontWeight: 600, cursor: 'pointer' }}>
          Все программы
        </span>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '14px',
      }}>
        {displayPrograms.map((program, i) => (
          <ProgramCard key={program.id} program={program} index={i} />
        ))}
      </div>
    </Card>
  )
}
