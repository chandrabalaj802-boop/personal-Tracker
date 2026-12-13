import json
import os
import sqlite3
from datetime import datetime

from flask import Flask, jsonify, render_template, request, send_file


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATABASE = os.path.join(BASE_DIR, "learntrack.db")

PYTHON_28_TOPICS = [
    "Setup, print, comments",
    "Variables and data types",
    "Input and type conversion",
    "Operators",
    "if, elif, else",
    "for and while loops",
    "Mini project - Number guessing game",
    "Strings and string methods",
    "Lists",
    "Tuples and sets",
    "Dictionaries",
    "Functions",
    "Arguments, return, scope, lambda",
    "Mini project - Contact book",
    "List and dictionary comprehensions",
    "Modules and packages",
    "File handling",
    "Exception handling",
    "JSON and CSV",
    "Recursion",
    "Mini project - Expense tracker with file storage",
    "Classes and objects",
    "Constructors and methods",
    "Inheritance and polymorphism",
    "Encapsulation and abstraction",
    "Iterators, generators, decorators",
    "Virtual environment, pip, APIs",
    "Final project - Library management system",
]

SIX_MONTH_DEFAULTS = [
    {"id": 1, "month": "Month 1", "title": "Python", "notes": "", "progress": 0},
    {"id": 2, "month": "Month 2", "title": "Python Advanced + DSA", "notes": "", "progress": 0},
    {"id": 3, "month": "Month 3", "title": "HTML + CSS + JavaScript", "notes": "", "progress": 0},
    {"id": 4, "month": "Month 4", "title": "Django + REST API", "notes": "", "progress": 0},
    {"id": 5, "month": "Month 5", "title": "SQL + Full Stack Integration", "notes": "", "progress": 0},
    {"id": 6, "month": "Month 6", "title": "Projects + Deployment", "notes": "", "progress": 0},
]


def create_app():
    app = Flask(__name__)

    with app.app_context():
        initialize_database()
        ensure_default_state()

    @app.get("/")
    def index():
        return render_template("index.html")

    @app.get("/import")
    def import_page():
        return render_template("import.html")

    @app.get("/api/state")
    def get_state():
        return jsonify(load_state())

    @app.post("/api/state")
    def save_state():
        state = request.get_json(silent=True)
        if not isinstance(state, dict):
            return jsonify({"error": "A JSON state object is required."}), 400
        replace_state(state)
        return jsonify({"ok": True})

    @app.post("/api/import")
    def import_state():
        if "file" in request.files:
            try:
                uploaded = request.files["file"].read()
                state = json.loads(uploaded.decode("utf-8"))
            except (UnicodeDecodeError, json.JSONDecodeError) as error:
                return jsonify({"error": f"Invalid JSON file: {error}"}), 400
        else:
            state = request.get_json(silent=True)

        if not isinstance(state, dict):
            return jsonify({"error": "The file must contain a Learntrack JSON object."}), 400

        if "state" in state and isinstance(state["state"], dict):
            state = state["state"]

        replace_state(state)
        return jsonify({"ok": True, "message": "Learntrack data imported successfully."})

    @app.get("/api/export")
    def export_state():
        export_path = os.path.join(BASE_DIR, "learntrack-export.json")
        payload = {
            "app": "Learntrack",
            "exportedAt": datetime.now().isoformat(),
            "state": load_state(),
        }
        with open(export_path, "w", encoding="utf-8") as export_file:
            json.dump(payload, export_file, ensure_ascii=False, indent=2)
        return send_file(export_path, as_attachment=True, download_name="learntrack-export.json")

    return app


def get_connection():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():
    connection = get_connection()
    connection.executescript(
        """
        CREATE TABLE IF NOT EXISTS settings (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            user_name TEXT NOT NULL DEFAULT 'Learner',
            profile_photo TEXT NOT NULL DEFAULT '',
            daily_hours_goal REAL NOT NULL DEFAULT 2,
            daily_tasks_goal INTEGER NOT NULL DEFAULT 3,
            college_leave_start TEXT NOT NULL DEFAULT '',
            college_leave_end TEXT NOT NULL DEFAULT ''
        );

        CREATE TABLE IF NOT EXISTS timetable_templates (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            start_time TEXT NOT NULL,
            end_time TEXT NOT NULL,
            planned_hours REAL NOT NULL
        );

        CREATE TABLE IF NOT EXISTS python_days (
            day INTEGER PRIMARY KEY,
            topic TEXT NOT NULL,
            is_mini_project INTEGER NOT NULL DEFAULT 0,
            checklist TEXT NOT NULL DEFAULT '{}',
            completed_dates TEXT NOT NULL DEFAULT '{}',
            actual_hours REAL NOT NULL DEFAULT 0,
            hours_date TEXT NOT NULL DEFAULT ''
        );

        CREATE TABLE IF NOT EXISTS daily_tasks (
            id TEXT PRIMARY KEY,
            data TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS holidays (
            id TEXT PRIMARY KEY,
            data TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS certificates (
            id TEXT PRIMARY KEY,
            data TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS roadmap (
            id INTEGER PRIMARY KEY,
            month TEXT NOT NULL,
            title TEXT NOT NULL,
            notes TEXT NOT NULL DEFAULT '',
            progress REAL NOT NULL DEFAULT 0
        );

        CREATE TABLE IF NOT EXISTS projects (
            id TEXT PRIMARY KEY,
            data TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS python_hours_log (
            date TEXT PRIMARY KEY,
            hours REAL NOT NULL
        );
        """
    )
    connection.commit()
    connection.close()


def ensure_default_state():
    connection = get_connection()
    settings = connection.execute("SELECT id FROM settings WHERE id = 1").fetchone()
    if settings is None:
        connection.execute(
            """
            INSERT INTO settings (
                id, user_name, profile_photo, daily_hours_goal,
                daily_tasks_goal, college_leave_start, college_leave_end
            ) VALUES (1, 'Learner', '', 2, 3, '', '')
            """
        )

    if connection.execute("SELECT COUNT(*) AS count FROM python_days").fetchone()["count"] == 0:
        for index, topic in enumerate(PYTHON_28_TOPICS, start=1):
            mini_project = "mini project" in topic.lower() or "final project" in topic.lower()
            connection.execute(
                """
                INSERT INTO python_days (
                    day, topic, is_mini_project, checklist, completed_dates,
                    actual_hours, hours_date
                ) VALUES (?, ?, ?, ?, ?, 0, '')
                """,
                (
                    index,
                    topic,
                    1 if mini_project else 0,
                    json.dumps({"learn": False, "problems": False, "revision": False}),
                    json.dumps({"learn": "", "problems": "", "revision": ""}),
                ),
            )

    if connection.execute("SELECT COUNT(*) AS count FROM roadmap").fetchone()["count"] == 0:
        for item in SIX_MONTH_DEFAULTS:
            connection.execute(
                "INSERT INTO roadmap (id, month, title, notes, progress) VALUES (?, ?, ?, ?, ?)",
                (item["id"], item["month"], item["title"], item["notes"], item["progress"]),
            )

    connection.commit()
    connection.close()


def load_state():
    connection = get_connection()
    setting_row = connection.execute("SELECT * FROM settings WHERE id = 1").fetchone()

    settings = {
        "userName": setting_row["user_name"],
        "profilePhoto": setting_row["profile_photo"],
        "dailyHoursGoal": setting_row["daily_hours_goal"],
        "dailyTasksGoal": setting_row["daily_tasks_goal"],
        "collegeLeaveStart": setting_row["college_leave_start"],
        "collegeLeaveEnd": setting_row["college_leave_end"],
        "timetableTemplates": [],
    }

    for row in connection.execute(
        "SELECT id, name, start_time, end_time, planned_hours FROM timetable_templates"
    ):
        settings["timetableTemplates"].append(
            {
                "id": row["id"],
                "name": row["name"],
                "startTime": row["start_time"],
                "endTime": row["end_time"],
                "plannedHours": row["planned_hours"],
            }
        )

    python_days = []
    for row in connection.execute("SELECT * FROM python_days ORDER BY day"):
        python_days.append(
            {
                "day": row["day"],
                "topic": row["topic"],
                "isMiniProject": bool(row["is_mini_project"]),
                "checklist": json.loads(row["checklist"]),
                "completedDates": json.loads(row["completed_dates"]),
                "actualHours": row["actual_hours"],
                "hoursDate": row["hours_date"],
            }
        )

    daily_tasks = [json.loads(row["data"]) for row in connection.execute("SELECT data FROM daily_tasks")]
    holidays = [json.loads(row["data"]) for row in connection.execute("SELECT data FROM holidays")]
    certificates = [json.loads(row["data"]) for row in connection.execute("SELECT data FROM certificates")]
    projects = [json.loads(row["data"]) for row in connection.execute("SELECT data FROM projects")]

    roadmap = [
        {
            "id": row["id"],
            "month": row["month"],
            "title": row["title"],
            "notes": row["notes"],
            "progress": row["progress"],
        }
        for row in connection.execute("SELECT * FROM roadmap ORDER BY id")
    ]

    python_hours_log = {
        row["date"]: row["hours"]
        for row in connection.execute("SELECT date, hours FROM python_hours_log")
    }

    connection.close()
    return {
        "settings": settings,
        "pythonDays": python_days,
        "dailyTasks": daily_tasks,
        "holidays": holidays,
        "certificates": certificates,
        "roadmap": roadmap,
        "projects": projects,
        "pythonHoursLog": python_hours_log,
    }


def replace_state(state):
    connection = get_connection()
    settings = state.get("settings") or {}
    connection.execute(
        "UPDATE settings SET user_name=?, profile_photo=?, daily_hours_goal=?, daily_tasks_goal=?, college_leave_start=?, college_leave_end=? WHERE id=1",
        (
            settings.get("userName", "Learner"),
            settings.get("profilePhoto", ""),
            settings.get("dailyHoursGoal", 2),
            settings.get("dailyTasksGoal", 3),
            settings.get("collegeLeaveStart", ""),
            settings.get("collegeLeaveEnd", ""),
        ),
    )

    connection.execute("DELETE FROM timetable_templates")
    for template in settings.get("timetableTemplates") or []:
        connection.execute(
            """
            INSERT INTO timetable_templates (id, name, start_time, end_time, planned_hours)
            VALUES (?, ?, ?, ?, ?)
            """,
            (
                str(template.get("id", "")),
                template.get("name", ""),
                template.get("startTime", ""),
                template.get("endTime", ""),
                template.get("plannedHours", 0),
            ),
        )

    connection.execute("DELETE FROM python_days")
    imported_python_days = state.get("pythonDays") or []
    for index, day in enumerate(imported_python_days, start=1):
        day_number = day.get("day", index)
        connection.execute(
            """
            INSERT INTO python_days (
                day, topic, is_mini_project, checklist, completed_dates,
                actual_hours, hours_date
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (
                day_number,
                day.get("topic", PYTHON_28_TOPICS[index - 1] if index <= 28 else ""),
                1 if day.get("isMiniProject", False) else 0,
                json.dumps(day.get("checklist") or {}),
                json.dumps(day.get("completedDates") or {}),
                day.get("actualHours", 0),
                day.get("hoursDate", ""),
            ),
        )

    replace_json_rows(connection, "daily_tasks", state.get("dailyTasks") or [])
    replace_json_rows(connection, "holidays", state.get("holidays") or [])
    replace_json_rows(connection, "certificates", state.get("certificates") or [])
    replace_json_rows(connection, "projects", state.get("projects") or [])

    connection.execute("DELETE FROM roadmap")
    roadmap = state.get("roadmap") or SIX_MONTH_DEFAULTS
    for item in roadmap:
        connection.execute(
            "INSERT INTO roadmap (id, month, title, notes, progress) VALUES (?, ?, ?, ?, ?)",
            (
                item.get("id"),
                item.get("month", ""),
                item.get("title", ""),
                item.get("notes", ""),
                item.get("progress", 0),
            ),
        )

    connection.execute("DELETE FROM python_hours_log")
    for date, hours in (state.get("pythonHoursLog") or {}).items():
        connection.execute(
            "INSERT INTO python_hours_log (date, hours) VALUES (?, ?)",
            (date, hours),
        )

    connection.commit()
    connection.close()


def replace_json_rows(connection, table_name, items):
    allowed_tables = {"daily_tasks", "holidays", "certificates", "projects"}
    if table_name not in allowed_tables:
        raise ValueError("Unknown table")

    connection.execute(f"DELETE FROM {table_name}")
    for item in items:
        item_id = str(item.get("id", ""))
        if not item_id:
            continue
        connection.execute(
            f"INSERT INTO {table_name} (id, data) VALUES (?, ?)",
            (item_id, json.dumps(item)),
        )


app = create_app()


if __name__ == "__main__":
    app.run(debug=True)
