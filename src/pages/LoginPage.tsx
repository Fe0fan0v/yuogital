import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogIn, Mail, Lock, GraduationCap, Sparkles, BookOpen, Users } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { GradientText } from '@/components/ui/GradientText'
import type { UserRole } from '@/types/user'
import { users } from '@/data/users'

const roleOptions = [
  { value: 'admin', label: 'Администратор' },
  { value: 'teacher', label: 'Педагог' },
  { value: 'student', label: 'Ученик' },
  { value: 'methodologist', label: 'Методист' },
]

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export function LoginPage() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [role, setRole] = useState<UserRole>('admin')
  const [email, setEmail] = useState('admin@yougital.ru')
  const [password, setPassword] = useState('admin123')
  const [error, setError] = useState('')

  if (isAuthenticated) {
    navigate('/dashboard', { replace: true })
    return null
  }

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole)
    const user = users.find((u) => u.role === newRole)
    if (user) {
      setEmail(user.email)
      setPassword(user.password)
    }
    setError('')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const success = login(email, password)
    if (success) {
      navigate('/dashboard', { replace: true })
    } else {
      setError('Неверный email или пароль')
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      {/* Left panel — gradient */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          width: '50%',
          background: 'linear-gradient(135deg, #4A6CF7 0%, #7B61FF 50%, #00C2FF 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px',
          position: 'relative',
          overflow: 'hidden',
        }}
        className="hidden lg:flex"
      >
        {/* Decorative blobs */}
        <div style={{
          position: 'absolute', top: '10%', left: '10%',
          width: '200px', height: '200px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.08)', filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute', bottom: '15%', right: '10%',
          width: '280px', height: '280px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)', filter: 'blur(60px)',
        }} />
        <div style={{
          position: 'absolute', top: '45%', left: '5%',
          width: '120px', height: '120px', borderRadius: '50%',
          background: 'rgba(0,194,255,0.15)', filter: 'blur(30px)',
        }} />

        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '420px' }}
        >
          <motion.div variants={item} style={{ marginBottom: '40px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '12px',
              background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)',
              borderRadius: '16px', padding: '12px 24px',
            }}>
              <GraduationCap size={32} color="white" />
              <span style={{
                color: 'white', fontWeight: 800, fontSize: '26px',
                fontFamily: 'var(--font-heading)',
              }}>
                Юgital
              </span>
            </div>
          </motion.div>

          <motion.h1 variants={item} style={{
            fontSize: '36px', fontWeight: 800, color: 'white',
            lineHeight: 1.2, marginBottom: '16px',
            fontFamily: 'var(--font-heading)',
          }}>
            Платформа нового поколения для обучения
          </motion.h1>

          <motion.p variants={item} style={{
            color: 'rgba(255,255,255,0.8)', fontSize: '17px',
            lineHeight: 1.6, marginBottom: '48px',
          }}>
            Интерактивное обучение, которое вдохновляет детей создавать будущее
          </motion.p>

          <motion.div variants={item} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { icon: Sparkles, text: 'Геймификация обучения' },
              { icon: BookOpen, text: 'Интерактивные курсы' },
              { icon: Users, text: 'Совместные проекты' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)',
                borderRadius: '14px', padding: '14px 20px',
              }}>
                <Icon size={20} color="#33D1FF" />
                <span style={{ color: 'white', fontWeight: 600, fontSize: '15px' }}>{text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Right panel — form */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 32px',
          background: 'white',
        }}
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          style={{ width: '100%', maxWidth: '420px' }}
        >
          {/* Mobile logo */}
          <motion.div
            variants={item}
            className="lg:hidden"
            style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px' }}
          >
            <GraduationCap size={32} color="#4A6CF7" />
            <span style={{ fontSize: '26px', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
              <GradientText>Юgital</GradientText>
            </span>
          </motion.div>

          <motion.div variants={item} style={{ marginBottom: '36px' }}>
            <h2 style={{
              fontSize: '32px', fontWeight: 800, color: '#1E293B',
              fontFamily: 'var(--font-heading)', marginBottom: '8px',
            }}>
              Добро пожаловать!
            </h2>
            <p style={{ color: '#64748B', fontSize: '16px', lineHeight: 1.5 }}>
              Войдите в свой аккаунт для продолжения
            </p>
          </motion.div>

          <form onSubmit={handleSubmit}>
            <motion.div variants={item} style={{ marginBottom: '24px' }}>
              <Select
                label="Роль"
                icon={<Users size={18} />}
                options={roleOptions}
                value={role}
                onChange={(e) => handleRoleChange(e.target.value as UserRole)}
              />
            </motion.div>

            <motion.div variants={item} style={{ marginBottom: '24px' }}>
              <Input
                label="Email"
                type="email"
                placeholder="your@email.com"
                icon={<Mail size={18} />}
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError('') }}
              />
            </motion.div>

            <motion.div variants={item} style={{ marginBottom: '32px' }}>
              <Input
                label="Пароль"
                type="password"
                placeholder="Введите пароль"
                icon={<Lock size={18} />}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError('') }}
                error={error}
              />
            </motion.div>

            <motion.div variants={item}>
              <Button
                type="submit"
                variant="gradient"
                fullWidth
                icon={<LogIn size={18} />}
              >
                Войти
              </Button>
            </motion.div>
          </form>

          {/* Test credentials */}
          <motion.div
            variants={item}
            style={{
              marginTop: '36px',
              padding: '20px',
              background: '#F8FAFC',
              borderRadius: '14px',
              border: '1px solid #E2E8F0',
            }}
          >
            <p style={{ fontSize: '12px', color: '#64748B', fontWeight: 700, marginBottom: '12px' }}>
              Тестовые аккаунты:
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {[
                { role: 'Админ', email: 'admin@yougital.ru', pass: 'admin123' },
                { role: 'Педагог', email: 'teacher@yougital.ru', pass: 'teacher123' },
                { role: 'Ученик', email: 'student@yougital.ru', pass: 'student123' },
                { role: 'Методист', email: 'method@yougital.ru', pass: 'method123' },
              ].map((cred) => (
                <p key={cred.role} style={{ fontSize: '13px', color: '#64748B', margin: 0 }}>
                  <span style={{ fontWeight: 700, color: '#1E293B' }}>{cred.role}:</span>{' '}
                  {cred.email} / {cred.pass}
                </p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
