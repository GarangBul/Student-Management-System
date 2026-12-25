import { DatabaseSync } from "node:sqlite";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const db = new DatabaseSync(join(root, "portal.sqlite3"));
db.exec(readFileSync(join(root, "seed.sql"), "utf8"));

function portalData() {
  const student = db.prepare("SELECT * FROM students WHERE id = ?").get("UOJ-DEMO-001");
  const courses = db.prepare(`
    SELECT c.code, c.name, c.credits, r.grade FROM courses c
    JOIN registrations r ON r.course_code = c.code
    WHERE r.student_id = ? ORDER BY c.rowid
  `).all(student.id);
  const exams = db.prepare(`
    SELECT c.name, e.date, e.time, e.venue FROM exams e
    JOIN courses c ON c.code = e.course_code
    JOIN registrations r ON r.course_code = c.code
    WHERE r.student_id = ? ORDER BY e.rowid
  `).all(student.id).map(row => [row.name, row.date, row.time, row.venue]);
  const announcements = db.prepare(
    "SELECT title, tag, date, text FROM announcements ORDER BY id"
  ).all();
  return { student, courses, exams, announcements };
}

const assets = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/styles.css", ["styles.css", "text/css; charset=utf-8"]],
  ["/portal.js", ["portal.js", "text/javascript; charset=utf-8"]],
  ["/uoj-logo.png", ["uoj-logo.png", "image/png"]]
]);

createServer((request, response) => {
  const path = new URL(request.url, "http://localhost").pathname;
  if (path === "/api/portal") {
    response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(portalData()));
  } else if (assets.has(path)) {
    const [file, type] = assets.get(path);
    response.writeHead(200, { "Content-Type": type });
    response.end(readFileSync(join(root, file)));
  } else {
    response.writeHead(404);
    response.end("Not found");
  }
}).listen(8000, "127.0.0.1", () => {
  console.log("Student portal: http://127.0.0.1:8000");
});
