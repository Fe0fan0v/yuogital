from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, Base
from app.api import auth, users, programs, groups, yuniks, schedule, activities


@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield


app = FastAPI(
    title="YouGital LMS API",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api")
app.include_router(users.router, prefix="/api")
app.include_router(programs.router, prefix="/api")
app.include_router(groups.router, prefix="/api")
app.include_router(yuniks.router, prefix="/api")
app.include_router(schedule.router, prefix="/api")
app.include_router(activities.router, prefix="/api")


@app.get("/api/health")
async def health():
    return {"status": "ok"}
