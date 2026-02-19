export interface YunikTransaction {
  id: string
  studentId: string
  studentName: string
  studentAvatar: string
  amount: number
  reason: string
  type: 'attendance' | 'activity' | 'bonus'
  groupName: string
  teacherName: string
  date: string
}
