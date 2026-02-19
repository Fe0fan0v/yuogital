# YouGital LMS — Контекст проекта

## Что это
Детская LMS (Learning Management System) — платформа для управления обучением детей. Название: **Юgital**.

## Репозиторий
- Remote: `https://github.com/Fe0fan0v/yuogital.git`
- Ветки: `dev` (разработка, текущая), `prod` (продакшен)
- Все изменения делаем в `dev`, в `prod` мержим стабильные версии

## Архитектура

### Frontend (корень проекта)
- **Стек**: React 18 + TypeScript + Vite 6 + Tailwind CSS 4 + Framer Motion + React Router 7
- **Path alias**: `@/` → `src/`
- **Сборка**: `npm run build` (tsc + vite build)
- **Dev**: `npm run dev`

### Backend (`backend/`)
- **Стек**: FastAPI + SQLAlchemy 2 (async) + asyncpg + PostgreSQL + Alembic
- **Точка входа**: `backend/app/main.py`
- **Конфиг**: `backend/app/config.py` (pydantic-settings, читает `.env`)
- **Аутентификация**: JWT (python-jose + passlib/bcrypt)
- **Seed**: `backend/app/seed.py` — заполняет БД демо-данными при первом запуске

### Docker (`docker-compose.yml`)
- **postgres** — PostgreSQL 16, порт 5432, user/pass/db: `yougital`
- **backend** — Python 3.12, порт 8000, запускает seed + uvicorn
- **frontend** — Node 20 (build) → nginx, порт 3000, проксирует `/api/` → backend
- **Запуск**: `docker-compose up --build`

## Модель данных

Ключевое решение: **вместо «Курсов» используем «Программы» + «Группы»**. Занятия проходят в группах, расписание привязано к группам. Оценки заменены на **Юники** (детская валюта).

### Сущности

| Сущность | Таблица БД | Frontend-тип | Описание |
|----------|-----------|-------------|----------|
| User | `users` | `src/types/user.ts` | 4 роли: admin, teacher, student, methodologist |
| Program | `programs` + `program_teachers` (m2m) | `src/types/program.ts` | Учебная программа, несколько педагогов |
| Group | `groups` | `src/types/group.ts` | Группа учеников, привязана к программе, расписание в JSON |
| YunikTransaction | `yunik_transactions` | `src/types/yunik.ts` | Начисление юников: attendance/activity/bonus |
| ScheduleEntry | `schedule_entries` | `src/types/schedule.ts` | Расписание: groupName + programTitle |
| Activity | `activities` | `src/types/activity.ts` | Лента: program/assignment/yunik/message/enrollment |

### Связи
- Program ↔ User (teachers): many-to-many через `program_teachers`
- Group → Program: many-to-one
- Group → User (teacher): many-to-one
- YunikTransaction → User (student), User (teacher), Group
- ScheduleEntry → Group (nullable), User (teacher)
- Activity → User

## Структура файлов

```
YouGital/
├── docker-compose.yml
├── frontend.Dockerfile
├── nginx.conf
├── package.json
├── tsconfig.json
├── vite.config.ts
├── src/
│   ├── types/          # TypeScript интерфейсы
│   │   ├── user.ts, program.ts, group.ts, yunik.ts, schedule.ts, activity.ts
│   ├── data/           # Моковые данные (фронт)
│   │   ├── users.ts, programs.ts, groups.ts, yuniks.ts, schedule.ts, activity.ts, students.ts
│   ├── components/
│   │   ├── dashboard/  # Виджеты дашборда
│   │   │   ├── ProgramsWidget.tsx, GroupsWidget.tsx, YuniksWidget.tsx
│   │   │   ├── ScheduleWidget.tsx, RecentActivityWidget.tsx, StudentsWidget.tsx
│   │   │   ├── WelcomeBanner.tsx, StatCard.tsx, ProgressChart.tsx
│   │   ├── layout/     # Sidebar.tsx, DashboardLayout.tsx, TopHeader.tsx, ProtectedRoute.tsx
│   │   ├── ui/         # Avatar, Badge, Button, Card, Input, Select, GradientText
│   ├── pages/          # LoginPage.tsx, DashboardPage.tsx
│   ├── context/        # AuthContext.tsx
│   ├── hooks/          # useAuth.ts
│   ├── design-system/  # tokens.ts, animations.ts
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   ├── alembic.ini
│   ├── alembic/        # env.py, versions/
│   ├── app/
│   │   ├── main.py     # FastAPI app, lifespan, CORS, роутеры
│   │   ├── config.py   # Settings (DATABASE_URL, SECRET_KEY, etc.)
│   │   ├── database.py # AsyncEngine, async_session, Base, get_db
│   │   ├── auth.py     # JWT: hash_password, verify_password, create_access_token, get_current_user
│   │   ├── seed.py     # Демо-данные для БД
│   │   ├── models/     # SQLAlchemy: user, program, group, yunik, schedule, activity
│   │   ├── schemas/    # Pydantic: user, program, group, yunik, schedule, activity
│   │   ├── api/        # Роутеры: auth, users, programs, groups, yuniks, schedule, activities
│   │   ├── crud/       # (пока пустой, логика в api/)
```

## API-эндпоинты

| Метод | Путь | Описание |
|-------|------|----------|
| POST | `/api/auth/register` | Регистрация |
| POST | `/api/auth/login` | Вход (возвращает JWT + user) |
| GET | `/api/users/me` | Текущий пользователь |
| GET | `/api/users/` | Список пользователей (?role=) |
| GET/POST/PATCH/DELETE | `/api/programs/` | CRUD программ |
| GET/POST/PATCH/DELETE | `/api/groups/` | CRUD групп (?program_id=) |
| GET/POST | `/api/yuniks/` | Список/начисление юников (?student_id=) |
| GET | `/api/yuniks/balance/{student_id}` | Баланс юников ученика |
| GET/POST/DELETE | `/api/schedule/` | Расписание (?teacher_id=) |
| GET | `/api/activities/` | Лента активности (?limit=) |
| GET | `/api/health` | Healthcheck |

## Роли и доступ (Sidebar)

| Пункт меню | admin | teacher | student | methodologist |
|------------|-------|---------|---------|---------------|
| Дашборд | + | + | + | + |
| Программы | + | + | + | + |
| Группы | + | + | + | - |
| Расписание | + | + | + | + |
| Ученики | + | + | - | - |
| Задания | - | + | + | - |
| Аналитика | + | - | - | + |
| Сообщения | + | + | + | + |
| Настройки | + | - | - | - |

## Дашборд — стат-карточки по ролям

- **admin**: Учеников, Программ, Педагогов, Групп
- **teacher**: Моих учеников, Моих групп, Моих программ, Юников выдано
- **student**: Моих групп, Баланс юников, Занятий на неделе, Посещаемость
- **methodologist**: Программ, Групп на ревью, Эффективность, Рекомендаций

## Демо-аккаунты (seed)

| Роль | Email | Пароль |
|------|-------|--------|
| admin | admin@yougital.ru | admin123 |
| teacher | maria@yougital.ru | teacher123 |
| teacher | olga@yougital.ru | teacher123 |
| student | dmitry@yougital.ru | student123 |
| student | artem@yougital.ru | student123 |
| student | sofia@yougital.ru | student123 |
| student | kirill@yougital.ru | student123 |
| methodologist | elena@yougital.ru | method123 |

## Что сделано

1. **Реструктуризация модели**: Course → Program + Group, Grade → Yunik
2. **Frontend**: Все типы, моковые данные, виджеты (Programs, Groups, Yuniks), Sidebar, DashboardPage обновлены
3. **Backend**: FastAPI с полным REST API, SQLAlchemy модели, JWT auth, seed-скрипт
4. **Docker**: docker-compose с 3 сервисами (postgres, backend, frontend/nginx)
5. **Git**: Репозиторий на GitHub, ветки dev + prod

## Что ещё НЕ сделано (TODO)

- [ ] Frontend пока использует моковые данные — нужно подключить к API (fetch/axios)
- [ ] Страницы: Programs, Groups, Students, Schedule, Analytics, Assignments, Messages, Settings — пока нет отдельных страниц (есть только Dashboard + Login)
- [ ] Роутинг: в Sidebar клики меняют `activeItem` но не навигируют через React Router
- [ ] CRUD группы ↔ ученики (group_students many-to-many таблица в БД)
- [ ] Alembic миграции: пока таблицы создаются через `create_all` в lifespan
- [ ] Тесты (pytest для backend, vitest/jest для frontend)
- [ ] CI/CD пайплайн
- [ ] Защита API по ролям (middleware/dependencies)
- [ ] Загрузка файлов / аватаров
- [ ] WebSocket для real-time уведомлений
