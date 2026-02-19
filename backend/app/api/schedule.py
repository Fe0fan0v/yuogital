from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.auth import get_current_user
from app.models.user import User
from app.models.schedule import ScheduleEntry
from app.schemas.schedule import ScheduleEntryCreate, ScheduleEntryRead

router = APIRouter(prefix="/schedule", tags=["schedule"])


def _to_read(entry: ScheduleEntry) -> ScheduleEntryRead:
    return ScheduleEntryRead(
        id=entry.id,
        title=entry.title,
        time=entry.time,
        duration=entry.duration,
        teacher=entry.teacher.name if entry.teacher else "",
        room=entry.room,
        type=entry.type,
        color=entry.color,
        group_name=entry.group.name if entry.group else "",
        program_title=entry.group.program.title if entry.group and entry.group.program else "",
    )


@router.get("/", response_model=list[ScheduleEntryRead])
async def list_schedule(
    teacher_id: str | None = None,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    query = select(ScheduleEntry)
    if teacher_id:
        query = query.where(ScheduleEntry.teacher_id == teacher_id)
    result = await db.execute(query.order_by(ScheduleEntry.time))
    return [_to_read(e) for e in result.scalars().all()]


@router.post("/", response_model=ScheduleEntryRead, status_code=201)
async def create_schedule_entry(
    data: ScheduleEntryCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    entry = ScheduleEntry(
        title=data.title,
        time=data.time,
        duration=data.duration,
        room=data.room,
        type=data.type,
        color=data.color,
        group_id=data.group_id,
        teacher_id=data.teacher_id,
    )
    db.add(entry)
    await db.commit()
    await db.refresh(entry)
    return _to_read(entry)


@router.delete("/{entry_id}", status_code=204)
async def delete_schedule_entry(
    entry_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(select(ScheduleEntry).where(ScheduleEntry.id == entry_id))
    entry = result.scalar_one_or_none()
    if not entry:
        raise HTTPException(status_code=404, detail="Schedule entry not found")
    await db.delete(entry)
    await db.commit()
