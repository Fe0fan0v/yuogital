import uuid
from datetime import datetime

from sqlalchemy import String, ForeignKey, DateTime, Enum as SAEnum
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Activity(Base):
    __tablename__ = "activities"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id: Mapped[str] = mapped_column(String, ForeignKey("users.id", ondelete="CASCADE"))
    action: Mapped[str] = mapped_column(String(255))
    target: Mapped[str] = mapped_column(String(500))
    type: Mapped[str] = mapped_column(
        SAEnum("program", "assignment", "yunik", "message", "enrollment", name="activity_type")
    )
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    user = relationship("User", lazy="selectin")
