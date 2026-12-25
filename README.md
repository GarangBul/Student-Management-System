# University of Juba student portal demo

A responsive, static student portal based on the supplied menu and university page examples.

## Run with the database

With Node.js 24 installed, open PowerShell in this folder and run

```powershell
node server.mjs
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). The first run creates
`portal.sqlite3` with fictional records. Keep the terminal open while using
the portal. Press Ctrl+C to stop the server. You may see a Node SQLite
experimental feature notice.

Alternatively, if Python 3 is installed, run `python server.py`.
Both servers use the same database file.

The database contains `students`, `courses`, `registrations`, `exams` and
`announcements` tables. The portal reads the sample student's records from
these tables. You can edit the database with a SQLite desktop editor or Python's
built-in `sqlite3` module. Startup inserts any missing sample rows again.

Opening `index.html` directly shows the built-in sample preview. Use the
Python server to see database changes.

## Publish

The static preview can be hosted by uploading `index.html`, `styles.css`,
`portal.js` and `uoj-logo.png` together. The database version requires a
hosting service that runs the Python application and provides persistent storage.
The included server is intended for local learning.

## Scope

All student records, grades and dates are fictional examples. Log out returns
to the demo welcome screen. The application does not provide real student
accounts or live university records. Obtain university approval before using
its branding for a public deployment.
