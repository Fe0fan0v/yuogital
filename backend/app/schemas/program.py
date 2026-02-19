from pydantic import BaseModel

from app.schemas.user import UserRead


class ProgramCreate(BaseModel):
    title: str
    description: str = ""
    category: str
    color: str = "#4A6CF7"
    icon: str = "Code"
    teacher_ids: list[str] = []


class ProgramUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    category: str | None = None
    color: str | None = None
    icon: str | None = None
    teacher_ids: list[str] | None = None


class ProgramRead(BaseModel):
    id: str
    title: str
    description: str
    category: str
    color: str
    icon: str
    students_count: int
    groups_count: int
    teacher_names: list[str] = []

    model_config = {"from_attributes": True}
