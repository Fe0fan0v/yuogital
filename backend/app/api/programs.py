from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.auth import get_current_user
from app.models.user import User
from app.models.program import Program, program_teachers
from app.schemas.program import ProgramCreate, ProgramRead, ProgramUpdate

router = APIRouter(prefix="/programs", tags=["programs"])


def _to_read(program: Program) -> ProgramRead:
    teacher_names = [t.name for t in program.teachers] if program.teachers else []
    return ProgramRead(
        id=program.id,
        title=program.title,
        description=program.description,
        category=program.category,
        color=program.color,
        icon=program.icon,
        students_count=program.students_count,
        groups_count=program.groups_count,
        teacher_names=teacher_names,
    )


@router.get("/", response_model=list[ProgramRead])
async def list_programs(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(select(Program).order_by(Program.title))
    return [_to_read(p) for p in result.scalars().all()]


@router.get("/{program_id}", response_model=ProgramRead)
async def get_program(
    program_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(select(Program).where(Program.id == program_id))
    program = result.scalar_one_or_none()
    if not program:
        raise HTTPException(status_code=404, detail="Program not found")
    return _to_read(program)


@router.post("/", response_model=ProgramRead, status_code=201)
async def create_program(
    data: ProgramCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    program = Program(
        title=data.title,
        description=data.description,
        category=data.category,
        color=data.color,
        icon=data.icon,
    )
    if data.teacher_ids:
        result = await db.execute(select(User).where(User.id.in_(data.teacher_ids)))
        program.teachers = list(result.scalars().all())

    db.add(program)
    await db.commit()
    await db.refresh(program)
    return _to_read(program)


@router.patch("/{program_id}", response_model=ProgramRead)
async def update_program(
    program_id: str,
    data: ProgramUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(select(Program).where(Program.id == program_id))
    program = result.scalar_one_or_none()
    if not program:
        raise HTTPException(status_code=404, detail="Program not found")

    for field, value in data.model_dump(exclude_unset=True).items():
        if field == "teacher_ids":
            res = await db.execute(select(User).where(User.id.in_(value)))
            program.teachers = list(res.scalars().all())
        else:
            setattr(program, field, value)

    await db.commit()
    await db.refresh(program)
    return _to_read(program)


@router.delete("/{program_id}", status_code=204)
async def delete_program(
    program_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(select(Program).where(Program.id == program_id))
    program = result.scalar_one_or_none()
    if not program:
        raise HTTPException(status_code=404, detail="Program not found")
    await db.delete(program)
    await db.commit()
