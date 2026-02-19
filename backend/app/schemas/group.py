from pydantic import BaseModel


class GroupScheduleSlot(BaseModel):
    dayOfWeek: str
    time: str
    duration: str
    room: str


class GroupCreate(BaseModel):
    name: str
    program_id: str
    teacher_id: str
    color: str = "#4A6CF7"
    schedule: list[GroupScheduleSlot] = []


class GroupUpdate(BaseModel):
    name: str | None = None
    teacher_id: str | None = None
    color: str | None = None
    schedule: list[GroupScheduleSlot] | None = None


class GroupRead(BaseModel):
    id: str
    name: str
    program_id: str
    program_title: str = ""
    teacher_name: str = ""
    color: str
    schedule: list[GroupScheduleSlot] = []
    student_count: int = 0

    model_config = {"from_attributes": True}
