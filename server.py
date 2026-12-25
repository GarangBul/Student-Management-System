"""Run the student portal locally with a SQLite database."""

import json
import sqlite3
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
DATABASE = ROOT / "portal.sqlite3"
ASSETS = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/index.html": ("index.html", "text/html; charset=utf-8"),
    "/styles.css": ("styles.css", "text/css; charset=utf-8"),
    "/portal.js": ("portal.js", "text/javascript; charset=utf-8"),
    "/uoj-logo.png": ("uoj-logo.png", "image/png"),
}


def connect():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def initialize_database():
    with connect() as db:
        db.executescript("""
            CREATE TABLE IF NOT EXISTS students (
                id TEXT PRIMARY KEY, name TEXT NOT NULL, programme TEXT NOT NULL,
                faculty TEXT NOT NULL, year TEXT NOT NULL, semester TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS courses (
                code TEXT PRIMARY KEY, name TEXT NOT NULL, credits INTEGER NOT NULL
            );
            CREATE TABLE IF NOT EXISTS registrations (
                student_id TEXT REFERENCES students(id),
                course_code TEXT REFERENCES courses(code),
                grade TEXT,
                PRIMARY KEY (student_id, course_code)
            );
            CREATE TABLE IF NOT EXISTS exams (
                course_code TEXT PRIMARY KEY REFERENCES courses(code),
                date TEXT NOT NULL, time TEXT NOT NULL, venue TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS announcements (
                id INTEGER PRIMARY KEY, title TEXT NOT NULL, tag TEXT NOT NULL,
                date TEXT NOT NULL, text TEXT NOT NULL
            );
        """)
        db.execute(
            "INSERT OR IGNORE INTO students VALUES (?, ?, ?, ?, ?, ?)",
            ("UOJ-DEMO-001", "Alex Morgan", "BSc Computer Science",
             "School of Computer Science and Information Technology", "Year 2", "Semester 1"),
        )
        db.executemany("INSERT OR IGNORE INTO courses VALUES (?, ?, ?)", [
            ("CSC 201", "Data Structures", 3),
            ("CSC 203", "Database Systems", 3),
            ("CSC 205", "Web Development", 3),
            ("MAT 211", "Discrete Mathematics", 3),
            ("CSC 207", "Computer Architecture", 3),
        ])
        db.executemany("INSERT OR IGNORE INTO registrations VALUES (?, ?, ?)", [
            ("UOJ-DEMO-001", "CSC 201", "A"),
            ("UOJ-DEMO-001", "CSC 203", "B+"),
            ("UOJ-DEMO-001", "CSC 205", "A"),
            ("UOJ-DEMO-001", "MAT 211", "B"),
            ("UOJ-DEMO-001", "CSC 207", "B+"),
        ])
        db.executemany("INSERT OR IGNORE INTO exams VALUES (?, ?, ?, ?)", [
            ("CSC 201", "Monday, 18 January 2027", "09:00–11:00", "Hall A"),
            ("CSC 203", "Wednesday, 20 January 2027", "10:00–12:00", "Hall B"),
            ("CSC 205", "Friday, 22 January 2027", "09:00–11:00", "Lab 2"),
        ])
        db.executemany("INSERT OR IGNORE INTO announcements VALUES (?, ?, ?, ?, ?)", [
            (1, "Semester examination timetable", "Examinations", "12 December 2026",
             "The sample examination timetable is available in your exam schedule."),
            (2, "Course registration reminder", "Registration", "8 December 2026",
             "Review your registered courses and contact your department if you need help."),
            (3, "Student services information", "Student services", "2 December 2026",
             "Your student services office can assist with academic enquiries."),
        ])


def portal_data():
    with connect() as db:
        student = dict(db.execute(
            "SELECT * FROM students WHERE id = ?", ("UOJ-DEMO-001",)
        ).fetchone())
        courses = [dict(row) for row in db.execute("""
            SELECT c.code, c.name, c.credits, r.grade FROM courses c
            JOIN registrations r ON r.course_code = c.code
            WHERE r.student_id = ? ORDER BY c.rowid
        """, (student["id"],))]
        exams = [list(row) for row in db.execute("""
            SELECT c.name, e.date, e.time, e.venue FROM exams e
            JOIN courses c ON c.code = e.course_code
            JOIN registrations r ON r.course_code = c.code
            WHERE r.student_id = ? ORDER BY e.rowid
        """, (student["id"],))]
        announcements = [dict(row) for row in db.execute(
            "SELECT title, tag, date, text FROM announcements ORDER BY id"
        )]
        return {"student": student, "courses": courses, "exams": exams,
                "announcements": announcements}


class PortalHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/api/portal":
            body = json.dumps(portal_data(), ensure_ascii=False).encode("utf-8")
            content_type = "application/json; charset=utf-8"
        elif path in ASSETS:
            filename, content_type = ASSETS[path]
            body = (ROOT / filename).read_bytes()
        else:
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    initialize_database()
    address = ("127.0.0.1", 8000)
    print("Student portal: http://127.0.0.1:8000", flush=True)
    HTTPServer(address, PortalHandler).serve_forever()
