from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.auth import get_current_user
from app.models.user import User
from app.models.activity import Activity
from app.schemas.activity import ActivityRead

router = APIRouter(prefix="/activities", tags=["activities"])


def _to_read(a: Activity) -> ActivityRead:
    return ActivityRead(
        id=a.id,
        user_name=a.user.name if a.user else "",
        user_avatar=a.user.avatar if a.user else "",
        action=a.action,
        target=a.target,
        type=a.type,
        created_at=a.created_at,
    )


@router.get("/", response_model=list[ActivityRead])
async def list_activities(
    limit: int = 20,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Activity).order_by(Activity.created_at.desc()).limit(limit)
    )
    return [_to_read(a) for a in result.scalars().all()]
