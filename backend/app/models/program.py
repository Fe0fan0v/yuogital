import uuid

from sqlalchemy import String, Integer, Table, Column, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base

program_teachers = Table(
    "program_teachers",
    Base.metadata,
    Column("program_id", String, ForeignKey("programs.id", ondelete="CASCADE"), primary_key=True),
    Column("teacher_id", String, ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
)


class Program(Base):
    __tablename__ = "programs"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title: Mapped[str] = mapped_column(String(255))
    description: Mapped[str] = mapped_column(String(1000), default="")
    category: Mapped[str] = mapped_column(String(100))
    color: Mapped[str] = mapped_column(String(20), default="#4A6CF7")
    icon: Mapped[str] = mapped_column(String(50), default="Code")
    students_count: Mapped[int] = mapped_column(Integer, default=0)
    groups_count: Mapped[int] = mapped_column(Integer, default=0)

    teachers = relationship("User", secondary=program_teachers, lazy="selectin")
