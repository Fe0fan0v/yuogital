from datetime import datetime

from pydantic import BaseModel


class YunikCreate(BaseModel):
    student_id: str
    group_id: str
    amount: int
    reason: str
    type: str  # attendance | activity | bonus


class YunikRead(BaseModel):
    id: str
    student_id: str
    student_name: str = ""
    student_avatar: str = ""
    amount: int
    reason: str
    type: str
    group_name: str = ""
    teacher_name: str = ""
    date: datetime

    model_config = {"from_attributes": True}
