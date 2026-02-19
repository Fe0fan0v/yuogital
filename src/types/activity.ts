export interface ActivityItem {
  id: string
  user: string
  action: string
  target: string
  time: string
  avatar: string
  type: 'program' | 'assignment' | 'yunik' | 'message' | 'enrollment'
}
