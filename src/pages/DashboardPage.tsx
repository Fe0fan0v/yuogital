import { motion } from 'framer-motion'
import {
  Users, BookOpen, GraduationCap, Coins,
  ClipboardList, Target, BarChart3,
  Clock, Lightbulb, FileText, UsersRound,
  CalendarCheck,
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { WelcomeBanner } from '@/components/dashboard/WelcomeBanner'
import { StatCard } from '@/components/dashboard/StatCard'
import { ScheduleWidget } from '@/components/dashboard/ScheduleWidget'
import { ProgramsWidget } from '@/components/dashboard/ProgramsWidget'
import { GroupsWidget } from '@/components/dashboard/GroupsWidget'
import { YuniksWidget } from '@/components/dashboard/YuniksWidget'
import { RecentActivityWidget } from '@/components/dashboard/RecentActivityWidget'
import { StudentsWidget } from '@/components/dashboard/StudentsWidget'
import { ProgressChart } from '@/components/dashboard/ProgressChart'
import { statCardGradients } from '@/design-system/tokens'
import type { UserRole } from '@/types/user'

interface StatConfig {
  icon: React.ReactNode
  label: string
  value: string | number
  change?: string
}

const statsByRole: Record<UserRole, StatConfig[]> = {
  admin: [
    { icon: <Users size={22} color="white" />, label: 'Учеников', value: 156, change: '+12 за месяц' },
    { icon: <BookOpen size={22} color="white" />, label: 'Программ', value: 8, change: '+2 новых' },
    { icon: <GraduationCap size={22} color="white" />, label: 'Педагогов', value: 8, change: '+1 за месяц' },
    { icon: <UsersRound size={22} color="white" />, label: 'Групп', value: 10, change: '+3 за месяц' },
  ],
  teacher: [
    { icon: <Users size={22} color="white" />, label: 'Моих учеников', value: 42, change: '+5 за месяц' },
    { icon: <UsersRound size={22} color="white" />, label: 'Моих групп', value: 6, change: '2 активных' },
    { icon: <BookOpen size={22} color="white" />, label: 'Моих программ', value: 4, change: '3 активных' },
    { icon: <Coins size={22} color="white" />, label: 'Юников выдано', value: 234, change: '+48 за неделю' },
  ],
  student: [
    { icon: <UsersRound size={22} color="white" />, label: 'Моих групп', value: 4, change: '3 активных' },
    { icon: <Coins size={22} color="white" />, label: 'Баланс юников', value: 73, change: '+12 за неделю' },
    { icon: <CalendarCheck size={22} color="white" />, label: 'Занятий на неделе', value: 8, change: '2 сегодня' },
    { icon: <Target size={22} color="white" />, label: 'Посещаемость', value: '92%', change: '+3% к прошлому месяцу' },
  ],
  methodologist: [
    { icon: <FileText size={22} color="white" />, label: 'Программ', value: 8, change: '+2 новых' },
    { icon: <ClipboardList size={22} color="white" />, label: 'Групп на ревью', value: 3, change: '1 срочная' },
    { icon: <BarChart3 size={22} color="white" />, label: 'Эффективность', value: '89%', change: '+4% к прошлому месяцу' },
    { icon: <Lightbulb size={22} color="white" />, label: 'Рекомендаций', value: 5, change: '2 новых' },
  ],
}

const chartDataByRole: Record<UserRole, { title: string; data: { label: string; value: number; color: string }[] }> = {
  admin: {
    title: 'Программы по категориям',
    data: [
      { label: 'Программирование', value: 3, color: '#4A6CF7' },
      { label: 'Творчество', value: 2, color: '#7B61FF' },
      { label: 'Технологии', value: 1, color: '#00C2FF' },
      { label: 'Другое', value: 2, color: '#10B981' },
    ],
  },
  teacher: {
    title: 'Мои ученики по уровню',
    data: [
      { label: 'Продвинутый', value: 12, color: '#10B981' },
      { label: 'Средний', value: 20, color: '#4A6CF7' },
      { label: 'Начинающий', value: 10, color: '#F59E0B' },
    ],
  },
  student: {
    title: 'Мои юники по типу',
    data: [
      { label: 'Посещение', value: 35, color: '#10B981' },
      { label: 'Активность', value: 25, color: '#4A6CF7' },
      { label: 'Бонусы', value: 13, color: '#F59E0B' },
    ],
  },
  methodologist: {
    title: 'Программы по статусу',
    data: [
      { label: 'Утверждено', value: 5, color: '#10B981' },
      { label: 'На ревью', value: 2, color: '#F59E0B' },
      { label: 'Черновик', value: 1, color: '#E2E8F0' },
    ],
  },
}

export function DashboardPage() {
  const { user } = useAuth()
  if (!user) return null

  const stats = statsByRole[user.role]
  const chartData = chartDataByRole[user.role]
  const showStudents = user.role === 'admin' || user.role === 'teacher'
  const showGroups = user.role === 'admin' || user.role === 'teacher'
  const showYuniks = user.role === 'student'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
    >
      {/* Welcome banner */}
      <WelcomeBanner />

      {/* Stat cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
      }}>
        {stats.map((stat, i) => (
          <StatCard
            key={stat.label}
            icon={stat.icon}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            gradient={statCardGradients[i % statCardGradients.length].bg}
          />
        ))}
      </div>

      {/* Main content: Schedule + Programs */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 2fr',
        gap: '24px',
      }}>
        <ScheduleWidget />
        <ProgramsWidget />
      </div>

      {/* Groups widget (admin/teacher) */}
      {showGroups && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '24px',
        }}>
          <GroupsWidget />
        </div>
      )}

      {/* Yuniks widget (student) */}
      {showYuniks && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '24px',
        }}>
          <YuniksWidget />
        </div>
      )}

      {/* Bottom row: Activity + Students/Chart */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: showStudents ? '1fr 1fr 1fr' : '2fr 1fr',
        gap: '24px',
      }}>
        <RecentActivityWidget />
        {showStudents && <StudentsWidget />}
        <ProgressChart title={chartData.title} data={chartData.data} />
      </div>
    </motion.div>
  )
}
