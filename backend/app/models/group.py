import uuid

from sqlalchemy import String, ForeignKey, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Group(Base):
    __tablename__ = "groups"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name: Mapped[str] = mapped_column(String(255))
    program_id: Mapped[str] = mapped_column(String, ForeignKey("programs.id", ondelete="CASCADE"))
    teacher_id: Mapped[str] = mapped_column(String, ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    color: Mapped[str] = mapped_column(String(20), default="#4A6CF7")
    schedule: Mapped[list] = mapped_column(JSON, default=list)

    program = relationship("Program", lazy="selectin")
    teacher = relationship("User", foreign_keys=[teacher_id], lazy="selectin")
