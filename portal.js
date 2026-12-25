let student = {
  name: "Alex Morgan",
  id: "UOJ-DEMO-001",
  programme: "BSc Computer Science",
  faculty: "School of Computer Science and Information Technology",
  year: "Year 2",
  semester: "Semester 1"
};

let courses = [
  { code: "CSC 201", name: "Data Structures", credits: 3, grade: "A" },
  { code: "CSC 203", name: "Database Systems", credits: 3, grade: "B+" },
  { code: "CSC 205", name: "Web Development", credits: 3, grade: "A" },
  { code: "MAT 211", name: "Discrete Mathematics", credits: 3, grade: "B" },
  { code: "CSC 207", name: "Computer Architecture", credits: 3, grade: "B+" }
];

let exams = [
  ["Data Structures", "Monday, 18 January 2027", "09:00–11:00", "Hall A"],
  ["Database Systems", "Wednesday, 20 January 2027", "10:00–12:00", "Hall B"],
  ["Web Development", "Friday, 22 January 2027", "09:00–11:00", "Lab 2"]
];

let announcements = [
  { title: "Semester examination timetable", tag: "Examinations", date: "12 December 2026", text: "The sample examination timetable is available in your exam schedule." },
  { title: "Course registration reminder", tag: "Registration", date: "8 December 2026", text: "Review your registered courses and contact your department if you need help." },
  { title: "Student services information", tag: "Student services", date: "2 December 2026", text: "Your student services office can assist with academic enquiries." }
];

const sections = [
  ["dashboard", "Dashboard", "⌂"],
  ["profile", "My profile", "◉"],
  ["results", "My results", "▤"],
  ["courses", "My courses", "▣"],
  ["exams", "Exam schedule", "▦"],
  ["status", "My status", "✓"],
  ["announcements", "Announcements", "◈"],
  ["welcome", "Log out", "↪"]
];

const nav = document.getElementById("navigation");
const content = document.getElementById("content");

function intro(title, description) {
  return `<div class="page-intro"><p class="eyebrow">Student workspace</p><h1>${title}</h1><p class="muted">${description}</p></div>`;
}

function table(headers, rows) {
  return `<div class="table-wrap"><table><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function notice(item) {
  return `<div class="row"><div><h3>${item.title}</h3><p class="muted">${item.date}</p></div><span class="pill">${item.tag}</span></div>`;
}

function dashboard() {
  return `<section class="hero"><p class="eyebrow">Student dashboard</p><h1>Welcome, ${student.name}</h1><p>${student.programme} · ${student.year} · ${student.semester}</p></section>
    <div class="metrics">
      <div class="card"><p class="eyebrow">Registered courses</p><p class="metric-value">${courses.length}</p><p class="muted">This semester</p></div>
      <div class="card"><p class="eyebrow">Credit hours</p><p class="metric-value">${courses.reduce((n,c) => n+c.credits,0)}</p><p class="muted">Registered credits</p></div>
      <div class="card"><p class="eyebrow">Academic status</p><p class="metric-value">Active</p><p class="muted">Enrollment current</p></div>
    </div>
    <section class="panel"><div class="section-head"><h2>Latest announcements</h2><a href="#announcements">View all</a></div>${announcements.slice(0,2).map(notice).join("")}</section>
    <h2>Quick access</h2><div class="cards">
      <a class="card quick" href="#results"><h3>My results</h3><p class="muted">Review your course grades.</p><span class="arrow">View results →</span></a>
      <a class="card quick" href="#courses"><h3>My courses</h3><p class="muted">See registered modules.</p><span class="arrow">View courses →</span></a>
      <a class="card quick" href="#exams"><h3>Exam schedule</h3><p class="muted">Check dates and venues.</p><span class="arrow">View schedule →</span></a>
    </div>`;
}

const pages = {
  dashboard,
  profile: () => intro("My profile", "Your student information at a glance.") +
    `<section class="panel"><h2>Student details</h2><dl>
      <dt>Full name</dt><dd>${student.name}</dd><dt>Student ID</dt><dd>${student.id}</dd>
      <dt>Programme</dt><dd>${student.programme}</dd><dt>School</dt><dd>${student.faculty}</dd>
      <dt>Academic year</dt><dd>${student.year}</dd><dt>Semester</dt><dd>${student.semester}</dd>
    </dl></section>`,
  results: () => intro("My results", "Sample grades for the current semester.") +
    `<section class="panel"><h2>Course results</h2>${table(["Code","Course","Credits","Grade"],courses.map(c => [c.code,c.name,c.credits,c.grade]))}</section>`,
  courses: () => intro("My courses", "Your registered modules for the current semester.") +
    `<section class="panel"><h2>Registered courses</h2>${table(["Code","Course","Credits"],courses.map(c => [c.code,c.name,c.credits]))}</section>`,
  exams: () => intro("Exam schedule", "Sample examination dates, times and venues.") +
    `<section class="panel"><h2>Examinations</h2>${table(["Course","Date","Time","Venue"],exams)}</section>`,
  status: () => intro("My status", "Your current academic and enrollment information.") +
    `<section class="panel"><h2>Enrollment</h2><dl><dt>Student status</dt><dd>Active</dd><dt>Programme</dt><dd>${student.programme}</dd><dt>Semester</dt><dd>${student.semester}</dd><dt>Registration</dt><dd>Complete</dd></dl></section>`,
  announcements: () => intro("Announcements", "Updates from student services.") +
    announcements.map(a => `<article class="panel"><span class="pill">${a.tag}</span><h2 style="margin:12px 0 4px">${a.title}</h2><p class="muted">${a.date}</p><p>${a.text}</p></article>`).join(""),
  welcome: () => `<section class="hero"><p class="eyebrow">University of Juba</p><h1>Student portal</h1><p>Explore the student information portal using the sample account.</p></section>
    <section class="panel"><h2>Demo access</h2><p class="muted">This demonstration uses fictional student information.</p><a class="action" href="#dashboard">Open demo dashboard</a></section>`
};

function render() {
  const requested = location.hash.slice(1) || "dashboard";
  const page = Object.hasOwn(pages, requested) ? requested : "dashboard";
  nav.innerHTML = sections.filter(([key]) => key !== "welcome").map(([key,label,icon]) =>
    `<a href="#${key}" ${key === page ? 'aria-current="page"' : ""}><span class="nav-icon" aria-hidden="true">${icon}</span>${label}</a>`
  ).join("") + (page === "welcome" ? "" : '<a href="#welcome"><span class="nav-icon" aria-hidden="true">↪</span>Log out</a>');
  content.innerHTML = pages[page]();
  document.title = `${sections.find(([key]) => key === page)[1]} | University of Juba`;
}

window.addEventListener("hashchange", render);
render();

// When served by the Python application, use the database records.
if (location.protocol === "http:" || location.protocol === "https:") {
  fetch("/api/portal")
    .then(response => {
      if (!response.ok) throw new Error("Could not load portal data");
      return response.json();
    })
    .then(data => {
      student = data.student;
      courses = data.courses;
      exams = data.exams;
      announcements = data.announcements;
      render();
    })
    .catch(() => {
      const message = document.createElement("p");
      message.className = "panel";
      message.textContent = "Database data could not be loaded. Showing sample preview data.";
      content.prepend(message);
    });
}
