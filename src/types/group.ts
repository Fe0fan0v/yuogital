export interface GroupScheduleSlot {
  dayOfWeek: string
  time: string
  duration: string
  room: string
}

export interface Group {
  id: string
  name: string
  programId: string
  programTitle: string
  teacherName: string
  studentIds: string[]
  schedule: GroupScheduleSlot[]
  color: string
}
