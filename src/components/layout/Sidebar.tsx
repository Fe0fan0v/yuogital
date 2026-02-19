import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Calendar,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  MessageSquare,
  ClipboardList,
  UsersRound,
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { Avatar } from '@/components/ui/Avatar'
import { roleLabels, roleColors, type UserRole } from '@/types/user'

interface NavItem {
  icon: React.ElementType
  label: string
  path: string
  roles: UserRole[]
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: 'Дашборд', path: '/dashboard', roles: ['admin', 'teacher', 'student', 'methodologist'] },
  { icon: BookOpen, label: 'Программы', path: '/programs', roles: ['admin', 'teacher', 'student', 'methodologist'] },
  { icon: UsersRound, label: 'Группы', path: '/groups', roles: ['admin', 'teacher', 'student'] },
  { icon: Calendar, label: 'Расписание', path: '/schedule', roles: ['admin', 'teacher', 'student', 'methodologist'] },
  { icon: Users, label: 'Ученики', path: '/students', roles: ['admin', 'teacher'] },
  { icon: ClipboardList, label: 'Задания', path: '/assignments', roles: ['teacher', 'student'] },
  { icon: BarChart3, label: 'Аналитика', path: '/analytics', roles: ['admin', 'methodologist'] },
  { icon: MessageSquare, label: 'Сообщения', path: '/messages', roles: ['admin', 'teacher', 'student', 'methodologist'] },
  { icon: Settings, label: 'Настройки', path: '/settings', roles: ['admin'] },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [activeItem, setActiveItem] = useState('/dashboard')

  if (!user) return null

  const filteredItems = navItems.filter((item) => item.roles.includes(user.role))

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 256 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      style={{
        height: '100vh',
        background: '#FFFFFF',
        borderRight: '1px solid #E2E8F0',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 30,
        overflow: 'hidden',
      }}
    >
      {/* Logo */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '0 20px',
        height: '68px',
        borderBottom: '1px solid #E2E8F0',
        flexShrink: 0,
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: '12px',
          background: 'linear-gradient(135deg, #4A6CF7, #7B61FF)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <GraduationCap size={20} color="white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              style={{
                fontWeight: 800, fontSize: '18px',
                fontFamily: 'var(--font-heading)',
                color: '#1E293B', whiteSpace: 'nowrap', overflow: 'hidden',
              }}
            >
              Юgital
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '16px 12px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {filteredItems.map((item) => {
          const Icon = item.icon
          const isActive = activeItem === item.path
          return (
            <motion.button
              key={item.path}
              whileHover={{ x: 3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveItem(item.path)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                transition: 'background 0.2s, color 0.2s',
                background: isActive ? 'rgba(74,108,247,0.1)' : 'transparent',
                color: isActive ? '#4A6CF7' : '#64748B',
                fontFamily: 'var(--font-body)',
                fontSize: '14px',
                fontWeight: 600,
              }}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={20} style={{ flexShrink: 0 }} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          )
        })}
      </nav>

      {/* Collapse toggle */}
      <div style={{ padding: '8px 12px' }}>
        <button
          onClick={onToggle}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
            gap: '8px',
            padding: '10px 12px',
            borderRadius: '12px',
            border: 'none',
            background: 'transparent',
            color: '#64748B',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: 500,
            fontFamily: 'var(--font-body)',
          }}
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Свернуть
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* User profile */}
      <div style={{
        borderTop: '1px solid #E2E8F0',
        padding: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <Avatar initials={user.avatar} size="md" color={roleColors[user.role]} />
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}
            >
              <p style={{ fontSize: '14px', fontWeight: 700, color: '#1E293B', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user.name}
              </p>
              <p style={{ fontSize: '12px', color: '#64748B', margin: 0 }}>
                {roleLabels[user.role]}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {!collapsed && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleLogout}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#64748B', flexShrink: 0, padding: '4px',
                display: 'flex', alignItems: 'center',
              }}
              title="Выйти"
            >
              <LogOut size={16} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  )
}
