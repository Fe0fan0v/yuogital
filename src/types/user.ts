export type UserRole = 'admin' | 'teacher' | 'student' | 'methodologist'

export interface User {
  id: string
  name: string
  email: string
  password: string
  role: UserRole
  avatar: string
}

export const roleLabels: Record<UserRole, string> = {
  admin: 'Администратор',
  teacher: 'Педагог',
  student: 'Ученик',
  methodologist: 'Методист',
}

export const roleColors: Record<UserRole, string> = {
  admin: '#4A6CF7',
  teacher: '#7B61FF',
  student: '#00C2FF',
  methodologist: '#10B981',
}
