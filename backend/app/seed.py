"""Seed script to populate the database with initial demo data."""
import asyncio

from sqlalchemy import select

from app.database import engine, async_session, Base
from app.auth import hash_password
from app.models.user import User
from app.models.program import Program, program_teachers
from app.models.group import Group
from app.models.yunik import YunikTransaction
from app.models.schedule import ScheduleEntry
from app.models.activity import Activity


async def seed():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with async_session() as db:
        # Check if already seeded
        result = await db.execute(select(User).limit(1))
        if result.scalar_one_or_none():
            print("Database already seeded, skipping.")
            return

        # --- Users ---
        users = [
            User(id="1", name="Алексей Петров", email="admin@yougital.ru", password_hash=hash_password("admin123"), role="admin", avatar="АП"),
            User(id="2", name="Мария Иванова", email="maria@yougital.ru", password_hash=hash_password("teacher123"), role="teacher", avatar="МИ"),
            User(id="3", name="Дмитрий Козлов", email="dmitry@yougital.ru", password_hash=hash_password("student123"), role="student", avatar="ДК"),
            User(id="4", name="Ольга Волкова", email="olga@yougital.ru", password_hash=hash_password("teacher123"), role="teacher", avatar="ОВ"),
            User(id="5", name="Елена Смирнова", email="elena@yougital.ru", password_hash=hash_password("method123"), role="methodologist", avatar="ЕС"),
            User(id="6", name="Артём Новиков", email="artem@yougital.ru", password_hash=hash_password("student123"), role="student", avatar="АН"),
            User(id="7", name="София Морозова", email="sofia@yougital.ru", password_hash=hash_password("student123"), role="student", avatar="СМ"),
            User(id="8", name="Кирилл Белов", email="kirill@yougital.ru", password_hash=hash_password("student123"), role="student", avatar="КБ"),
        ]
        db.add_all(users)
        await db.flush()

        # --- Programs ---
        progs = [
            Program(id="p1", title="Основы программирования", description="Введение в мир кода через Scratch и Python", category="Программирование", color="#4A6CF7", icon="Code", students_count=28, groups_count=3),
            Program(id="p2", title="Цифровое искусство", description="Рисование и анимация на планшете", category="Творчество", color="#7B61FF", icon="Palette", students_count=12, groups_count=1),
            Program(id="p3", title="Робототехника", description="Конструирование и программирование роботов", category="Технологии", color="#00C2FF", icon="Bot", students_count=10, groups_count=1),
            Program(id="p4", title="Математические головоломки", description="Логика и математика через игры", category="Математика", color="#10B981", icon="Brain", students_count=18, groups_count=2),
            Program(id="p5", title="Веб-дизайн", description="Создание красивых сайтов с нуля", category="Программирование", color="#F59E0B", icon="Globe", students_count=14, groups_count=1),
            Program(id="p6", title="3D-моделирование", description="Создание трёхмерных объектов и миров", category="Творчество", color="#EF4444", icon="Box", students_count=8, groups_count=1),
            Program(id="p7", title="Английский для IT", description="Технический английский для будущих разработчиков", category="Языки", color="#7B61FF", icon="Languages", students_count=20, groups_count=2),
            Program(id="p8", title="Создание игр", description="Разработка простых 2D-игр", category="Программирование", color="#00C2FF", icon="Gamepad2", students_count=16, groups_count=1),
        ]
        db.add_all(progs)
        await db.flush()

        # Many-to-many: program <-> teachers
        teacher_map = {
            "p1": ["2", "4"], "p2": ["4"], "p3": ["2"], "p4": ["4", "2"],
            "p5": ["2"], "p6": ["4"], "p7": ["2", "4"], "p8": ["4"],
        }
        for prog_id, t_ids in teacher_map.items():
            for t_id in t_ids:
                await db.execute(program_teachers.insert().values(program_id=prog_id, teacher_id=t_id))

        # --- Groups ---
        grps = [
            Group(id="g1", name="Программирование А1", program_id="p1", teacher_id="2", color="#4A6CF7", schedule=[{"dayOfWeek": "Пн", "time": "09:00", "duration": "45 мин", "room": "Кабинет 201"}, {"dayOfWeek": "Ср", "time": "09:00", "duration": "45 мин", "room": "Кабинет 201"}]),
            Group(id="g2", name="Программирование Б1", program_id="p1", teacher_id="2", color="#4A6CF7", schedule=[{"dayOfWeek": "Вт", "time": "10:00", "duration": "45 мин", "room": "Кабинет 201"}, {"dayOfWeek": "Чт", "time": "10:00", "duration": "45 мин", "room": "Кабинет 201"}]),
            Group(id="g3", name="Программирование В1", program_id="p1", teacher_id="4", color="#4A6CF7", schedule=[{"dayOfWeek": "Пт", "time": "11:00", "duration": "45 мин", "room": "Кабинет 202"}]),
            Group(id="g4", name="Цифровое искусство А1", program_id="p2", teacher_id="4", color="#7B61FF", schedule=[{"dayOfWeek": "Вт", "time": "14:00", "duration": "45 мин", "room": "Студия 3"}, {"dayOfWeek": "Пт", "time": "14:00", "duration": "45 мин", "room": "Студия 3"}]),
            Group(id="g5", name="Робототехника А1", program_id="p3", teacher_id="2", color="#00C2FF", schedule=[{"dayOfWeek": "Ср", "time": "11:00", "duration": "90 мин", "room": "Лаборатория"}]),
            Group(id="g6", name="Матголоволомки А1", program_id="p4", teacher_id="4", color="#10B981", schedule=[{"dayOfWeek": "Чт", "time": "14:00", "duration": "45 мин", "room": "Кабинет 105"}]),
            Group(id="g7", name="Матголоволомки Б1", program_id="p4", teacher_id="2", color="#10B981", schedule=[{"dayOfWeek": "Пн", "time": "14:00", "duration": "45 мин", "room": "Кабинет 105"}]),
            Group(id="g8", name="Веб-дизайн А1", program_id="p5", teacher_id="2", color="#F59E0B", schedule=[{"dayOfWeek": "Пн", "time": "09:30", "duration": "45 мин", "room": "Кабинет 202"}, {"dayOfWeek": "Чт", "time": "09:30", "duration": "45 мин", "room": "Кабинет 202"}]),
            Group(id="g9", name="Англ. для IT А1", program_id="p7", teacher_id="2", color="#7B61FF", schedule=[{"dayOfWeek": "Вт", "time": "14:30", "duration": "45 мин", "room": "Кабинет 108"}, {"dayOfWeek": "Пт", "time": "14:30", "duration": "45 мин", "room": "Кабинет 108"}]),
            Group(id="g10", name="Создание игр А1", program_id="p8", teacher_id="4", color="#00C2FF", schedule=[{"dayOfWeek": "Ср", "time": "10:30", "duration": "45 мин", "room": "Кабинет 301"}]),
        ]
        db.add_all(grps)
        await db.flush()

        # --- Schedule Entries ---
        sched = [
            ScheduleEntry(title="Основы программирования", time="09:00", duration="45 мин", room="Кабинет 201", type="lesson", color="#4A6CF7", group_id="g1", teacher_id="2"),
            ScheduleEntry(title="Цифровое искусство", time="10:00", duration="45 мин", room="Студия 3", type="lesson", color="#7B61FF", group_id="g4", teacher_id="4"),
            ScheduleEntry(title="Робототехника — мастер-класс", time="11:00", duration="90 мин", room="Лаборатория", type="workshop", color="#00C2FF", group_id="g5", teacher_id="2"),
            ScheduleEntry(title="Консультация по проектам", time="13:00", duration="30 мин", room="Онлайн", type="consultation", color="#10B981", group_id=None, teacher_id="4"),
            ScheduleEntry(title="Математические головоломки", time="14:00", duration="45 мин", room="Кабинет 105", type="lesson", color="#F59E0B", group_id="g6", teacher_id="4"),
            ScheduleEntry(title="Собрание педагогов", time="15:30", duration="60 мин", room="Конференц-зал", type="meeting", color="#EF4444", group_id=None, teacher_id="1"),
        ]
        db.add_all(sched)

        # --- Yunik Transactions ---
        yuniks = [
            YunikTransaction(student_id="3", group_id="g1", teacher_id="2", amount=5, reason="Посещение занятия", type="attendance"),
            YunikTransaction(student_id="7", group_id="g4", teacher_id="4", amount=10, reason="Активная работа на уроке", type="activity"),
            YunikTransaction(student_id="6", group_id="g5", teacher_id="2", amount=15, reason="Победа в конкурсе проектов", type="bonus"),
            YunikTransaction(student_id="8", group_id="g10", teacher_id="4", amount=5, reason="Посещение занятия", type="attendance"),
            YunikTransaction(student_id="3", group_id="g1", teacher_id="2", amount=8, reason="Помощь однокласснику", type="bonus"),
            YunikTransaction(student_id="7", group_id="g6", teacher_id="4", amount=5, reason="Посещение занятия", type="attendance"),
            YunikTransaction(student_id="6", group_id="g9", teacher_id="2", amount=10, reason="Отличный результат на контрольной", type="activity"),
            YunikTransaction(student_id="8", group_id="g6", teacher_id="4", amount=3, reason="Участие в викторине", type="activity"),
        ]
        db.add_all(yuniks)

        # --- Activities ---
        acts = [
            Activity(user_id="3", action="завершил занятие", target="Программирование А1 — Урок 18", type="program"),
            Activity(user_id="7", action="сдала задание", target="Цифровое искусство А1 — Проект «Мой мир»", type="assignment"),
            Activity(user_id="2", action="начислила юники", target="Робототехника А1 — 10 юников за активность", type="yunik"),
            Activity(user_id="6", action="вступил в группу", target="Создание игр А1", type="enrollment"),
            Activity(user_id="8", action="отправил сообщение", target="Чат группы «Веб-дизайн А1»", type="message"),
        ]
        db.add_all(acts)

        await db.commit()
        print("Database seeded successfully!")


if __name__ == "__main__":
    asyncio.run(seed())
