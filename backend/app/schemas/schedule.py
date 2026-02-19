from pydantic import BaseModel


class ScheduleEntryCreate(BaseModel):
    title: str
    time: str
    duration: str
    room: str
    type: str  # lesson | workshop | consultation | meeting
    color: str = "#4A6CF7"
    group_id: str | None = None
    teacher_id: str


class ScheduleEntryRead(BaseModel):
    id: str
    title: str
    time: str
    duration: str
    teacher: str = ""
    room: str
    type: str
    color: str
    group_name: str = ""
    program_title: str = ""

    model_config = {"from_attributes": True}
