export interface ScheduleEntry {
  id: string
  title: string
  time: string
  duration: string
  teacher: string
  room: string
  type: 'lesson' | 'workshop' | 'consultation' | 'meeting'
  color: string
  groupName: string
  programTitle: string
}
