export interface StudentInfo {
  id: string
  name: string
  avatar: string
  groupsCount: number
  yuniksBalance: number
  lastActive: string
  status: 'active' | 'inactive'
}

export const students: StudentInfo[] = [
  {
    id: '3',
    name: 'Дмитрий Козлов',
    avatar: 'ДК',
    groupsCount: 4,
    yuniksBalance: 73,
    lastActive: 'Сейчас онлайн',
    status: 'active',
  },
  {
    id: '6',
    name: 'Артём Новиков',
    avatar: 'АН',
    groupsCount: 3,
    yuniksBalance: 45,
    lastActive: '1 час назад',
    status: 'active',
  },
  {
    id: '7',
    name: 'София Морозова',
    avatar: 'СМ',
    groupsCount: 5,
    yuniksBalance: 92,
    lastActive: '2 часа назад',
    status: 'active',
  },
  {
    id: '8',
    name: 'Кирилл Белов',
    avatar: 'КБ',
    groupsCount: 2,
    yuniksBalance: 18,
    lastActive: 'Вчера',
    status: 'inactive',
  },
]
