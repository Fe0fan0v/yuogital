import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

export function WelcomeBanner() {
  const { user } = useAuth()
  if (!user) return null

  const today = new Date()
  const dateStr = today.toLocaleDateString('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const hour = today.getHours()
  const greeting = hour < 12 ? 'Доброе утро' : hour < 18 ? 'Добрый день' : 'Добрый вечер'

  const subtitle: Record<string, string> = {
    admin: 'Управляйте платформой и следите за прогрессом учеников',
    teacher: 'У вас запланированы занятия на сегодня. Отличного дня!',
    student: 'Продолжайте учиться — новые знания ждут!',
    methodologist: 'Проверьте обновления учебных программ',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        background: 'linear-gradient(135deg, #4A6CF7 0%, #7B61FF 60%, #00C2FF 100%)',
        borderRadius: '20px',
        padding: '32px 36px',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', top: '0', right: '40px',
        width: '160px', height: '160px', borderRadius: '50%',
        background: 'rgba(255,255,255,0.08)', filter: 'blur(30px)',
      }} />
      <div style={{
        position: 'absolute', bottom: '-20px', right: '200px',
        width: '100px', height: '100px', borderRadius: '50%',
        background: 'rgba(0,194,255,0.15)', filter: 'blur(20px)',
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Sparkles size={18} color="#33D1FF" />
          <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '14px', fontWeight: 500, textTransform: 'capitalize' }}>
            {dateStr}
          </span>
        </div>
        <h2 style={{
          fontSize: '28px', fontWeight: 800,
          fontFamily: 'var(--font-heading)',
          margin: '0 0 8px 0',
        }}>
          {greeting}, {user.name.split(' ')[0]}!
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '15px', margin: 0, lineHeight: 1.5 }}>
          {subtitle[user.role]}
        </p>
      </div>
    </motion.div>
  )
}
