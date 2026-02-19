from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.auth import get_current_user
from app.models.user import User
from app.models.yunik import YunikTransaction
from app.schemas.yunik import YunikCreate, YunikRead

router = APIRouter(prefix="/yuniks", tags=["yuniks"])


def _to_read(tx: YunikTransaction) -> YunikRead:
    return YunikRead(
        id=tx.id,
        student_id=tx.student_id,
        student_name=tx.student.name if tx.student else "",
        student_avatar=tx.student.avatar if tx.student else "",
        amount=tx.amount,
        reason=tx.reason,
        type=tx.type,
        group_name=tx.group.name if tx.group else "",
        teacher_name=tx.teacher.name if tx.teacher else "",
        date=tx.date,
    )


@router.get("/", response_model=list[YunikRead])
async def list_yuniks(
    student_id: str | None = None,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    query = select(YunikTransaction)
    if student_id:
        query = query.where(YunikTransaction.student_id == student_id)
    result = await db.execute(query.order_by(YunikTransaction.date.desc()))
    return [_to_read(tx) for tx in result.scalars().all()]


@router.post("/", response_model=YunikRead, status_code=201)
async def create_yunik(
    data: YunikCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    tx = YunikTransaction(
        student_id=data.student_id,
        group_id=data.group_id,
        teacher_id=current_user.id,
        amount=data.amount,
        reason=data.reason,
        type=data.type,
    )
    db.add(tx)
    await db.commit()
    await db.refresh(tx)
    return _to_read(tx)


@router.get("/balance/{student_id}")
async def get_balance(
    student_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    from sqlalchemy import func
    result = await db.execute(
        select(func.coalesce(func.sum(YunikTransaction.amount), 0))
        .where(YunikTransaction.student_id == student_id)
    )
    balance = result.scalar()
    return {"student_id": student_id, "balance": balance}
