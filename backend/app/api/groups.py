from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.auth import get_current_user
from app.models.user import User
from app.models.group import Group
from app.schemas.group import GroupCreate, GroupRead, GroupUpdate, GroupScheduleSlot

router = APIRouter(prefix="/groups", tags=["groups"])


def _to_read(group: Group, student_count: int = 0) -> GroupRead:
    schedule_slots = [GroupScheduleSlot(**s) for s in (group.schedule or [])]
    return GroupRead(
        id=group.id,
        name=group.name,
        program_id=group.program_id,
        program_title=group.program.title if group.program else "",
        teacher_name=group.teacher.name if group.teacher else "",
        color=group.color,
        schedule=schedule_slots,
        student_count=student_count,
    )


@router.get("/", response_model=list[GroupRead])
async def list_groups(
    program_id: str | None = None,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    query = select(Group)
    if program_id:
        query = query.where(Group.program_id == program_id)
    result = await db.execute(query.order_by(Group.name))
    return [_to_read(g) for g in result.scalars().all()]


@router.get("/{group_id}", response_model=GroupRead)
async def get_group(
    group_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(select(Group).where(Group.id == group_id))
    group = result.scalar_one_or_none()
    if not group:
        raise HTTPException(status_code=404, detail="Group not found")
    return _to_read(group)


@router.post("/", response_model=GroupRead, status_code=201)
async def create_group(
    data: GroupCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    group = Group(
        name=data.name,
        program_id=data.program_id,
        teacher_id=data.teacher_id,
        color=data.color,
        schedule=[s.model_dump() for s in data.schedule],
    )
    db.add(group)
    await db.commit()
    await db.refresh(group)
    return _to_read(group)


@router.patch("/{group_id}", response_model=GroupRead)
async def update_group(
    group_id: str,
    data: GroupUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(select(Group).where(Group.id == group_id))
    group = result.scalar_one_or_none()
    if not group:
        raise HTTPException(status_code=404, detail="Group not found")

    update_data = data.model_dump(exclude_unset=True)
    if "schedule" in update_data and update_data["schedule"] is not None:
        update_data["schedule"] = [s.model_dump() for s in data.schedule]

    for field, value in update_data.items():
        setattr(group, field, value)

    await db.commit()
    await db.refresh(group)
    return _to_read(group)


@router.delete("/{group_id}", status_code=204)
async def delete_group(
    group_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(select(Group).where(Group.id == group_id))
    group = result.scalar_one_or_none()
    if not group:
        raise HTTPException(status_code=404, detail="Group not found")
    await db.delete(group)
    await db.commit()
