import uuid
from datetime import datetime

from sqlalchemy import String, Integer, ForeignKey, DateTime, Enum as SAEnum
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class YunikTransaction(Base):
    __tablename__ = "yunik_transactions"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    student_id: Mapped[str] = mapped_column(String, ForeignKey("users.id", ondelete="CASCADE"))
    group_id: Mapped[str] = mapped_column(String, ForeignKey("groups.id", ondelete="CASCADE"))
    teacher_id: Mapped[str] = mapped_column(String, ForeignKey("users.id", ondelete="CASCADE"))
    amount: Mapped[int] = mapped_column(Integer)
    reason: Mapped[str] = mapped_column(String(500))
    type: Mapped[str] = mapped_column(SAEnum("attendance", "activity", "bonus", name="yunik_type"))
    date: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    student = relationship("User", foreign_keys=[student_id], lazy="selectin")
    group = relationship("Group", lazy="selectin")
    teacher = relationship("User", foreign_keys=[teacher_id], lazy="selectin")
