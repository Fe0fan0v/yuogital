import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'

interface ProgressData {
  label: string
  value: number
  color: string
}

interface ProgressChartProps {
  title: string
  data: ProgressData[]
}

export function ProgressChart({ title, data }: ProgressChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0)

  // Build conic gradient
  let accumulated = 0
  const segments = data.map((d) => {
    const start = (accumulated / total) * 360
    accumulated += d.value
    const end = (accumulated / total) * 360
    return `${d.color} ${start}deg ${end}deg`
  })

  const conicGradient = `conic-gradient(${segments.join(', ')})`

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Card hover={false}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B', fontFamily: 'var(--font-heading)', margin: '0 0 24px 0' }}>
          {title}
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          {/* Donut chart */}
          <div style={{ position: 'relative', width: '120px', height: '120px', flexShrink: 0 }}>
            <div style={{
              width: '100%', height: '100%', borderRadius: '50%',
              background: conicGradient,
            }} />
            <div style={{
              position: 'absolute', inset: '14px',
              background: 'white', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontSize: '22px', fontWeight: 800, color: '#1E293B', fontFamily: 'var(--font-heading)' }}>
                {total}
              </span>
            </div>
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
            {data.map((d) => (
              <div key={d.label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: d.color, flexShrink: 0 }} />
                <span style={{ fontSize: '13px', color: '#64748B', flex: 1 }}>{d.label}</span>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#1E293B' }}>{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
