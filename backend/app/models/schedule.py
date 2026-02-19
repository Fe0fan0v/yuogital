import uuid

from sqlalchemy import String, ForeignKey, Enum as SAEnum
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class ScheduleEntry(Base):
    __tablename__ = "schedule_entries"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title: Mapped[str] = mapped_column(String(255))
    time: Mapped[str] = mapped_column(String(10))
    duration: Mapped[str] = mapped_column(String(20))
    room: Mapped[str] = mapped_column(String(100))
    type: Mapped[str] = mapped_column(
        SAEnum("lesson", "workshop", "consultation", "meeting", name="schedule_type")
    )
    color: Mapped[str] = mapped_column(String(20), default="#4A6CF7")
    group_id: Mapped[str | None] = mapped_column(String, ForeignKey("groups.id", ondelete="SET NULL"), nullable=True)
    teacher_id: Mapped[str] = mapped_column(String, ForeignKey("users.id", ondelete="CASCADE"))

    group = relationship("Group", lazy="selectin")
    teacher = relationship("User", lazy="selectin")
