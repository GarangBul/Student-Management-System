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
INSERT OR IGNORE INTO students VALUES
  ('UOJ-DEMO-001', 'Alex Morgan', 'BSc Computer Science',
   'School of Computer Science and Information Technology', 'Year 2', 'Semester 1');
INSERT OR IGNORE INTO courses VALUES
  ('CSC 201', 'Data Structures', 3),
  ('CSC 203', 'Database Systems', 3),
  ('CSC 205', 'Web Development', 3),
  ('MAT 211', 'Discrete Mathematics', 3),
  ('CSC 207', 'Computer Architecture', 3);
INSERT OR IGNORE INTO registrations VALUES
  ('UOJ-DEMO-001', 'CSC 201', 'A'),
  ('UOJ-DEMO-001', 'CSC 203', 'B+'),
  ('UOJ-DEMO-001', 'CSC 205', 'A'),
  ('UOJ-DEMO-001', 'MAT 211', 'B'),
  ('UOJ-DEMO-001', 'CSC 207', 'B+');
INSERT OR IGNORE INTO exams VALUES
  ('CSC 201', 'Monday, 18 January 2027', '09:00–11:00', 'Hall A'),
  ('CSC 203', 'Wednesday, 20 January 2027', '10:00–12:00', 'Hall B'),
  ('CSC 205', 'Friday, 22 January 2027', '09:00–11:00', 'Lab 2');
INSERT OR IGNORE INTO announcements VALUES
  (1, 'Semester examination timetable', 'Examinations', '12 December 2026',
   'The sample examination timetable is available in your exam schedule.'),
  (2, 'Course registration reminder', 'Registration', '8 December 2026',
   'Review your registered courses and contact your department if you need help.'),
  (3, 'Student services information', 'Student services', '2 December 2026',
   'Your student services office can assist with academic enquiries.');
