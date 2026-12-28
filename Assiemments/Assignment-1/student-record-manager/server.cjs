const http = require("http");
const fs = require("fs");
const path = require("path");
const querystring = require("querystring");

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "students.json");

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function readStudents(callback) {
  fs.readFile(DATA_FILE, "utf8", (err, fileData) => {
    if (err) {
      if (err.code === "ENOENT") return callback(null, []);
      return callback(err);
    }

    if (!fileData.trim()) return callback(null, []);

    try {
      const parsed = JSON.parse(fileData);
      callback(null, Array.isArray(parsed) ? parsed : []);
    } catch {
      callback(null, []);
    }
  });
}

function writeStudents(students, callback) {
  fs.writeFile(DATA_FILE, JSON.stringify(students, null, 2), "utf8", callback);
}

function collectRequestBody(req, callback) {
  let body = "";
  req.on("data", (chunk) => {
    body += chunk.toString();
    // Basic payload size guard (1 MB)
    if (body.length > 1e6) {
      req.destroy();
    }
  });
  req.on("end", () => callback(null, body));
  req.on("error", callback);
}

function sendHtml(res, statusCode, html) {
  res.writeHead(statusCode, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload, null, 2));
}

const SHARED_STYLES = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
    background: #f1f5f9;
    color: #0f172a;
    padding: 36px 20px;
    line-height: 1.5;
  }
  .container {
    max-width: 920px;
    margin: 0 auto;
    background: #ffffff;
    padding: 28px 32px;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
  }
  h1 { font-size: 1.75rem; margin-bottom: 6px; color: #1e293b; }
  .subtitle { color: #64748b; margin-bottom: 22px; font-size: 0.95rem; }
  .alert {
    padding: 10px 14px;
    border-radius: 8px;
    margin-bottom: 18px;
    font-size: 0.92rem;
  }
  .alert-error { background: #fee2e2; color: #991b1b; border: 1px solid #fecaca; }
  label { display: block; font-weight: 600; font-size: 0.9rem; margin-bottom: 4px; color: #334155; }
  input {
    width: 100%;
    padding: 10px 12px;
    margin-bottom: 14px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 0.95rem;
  }
  input:focus { outline: none; border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15); }
  .btn {
    display: inline-block;
    padding: 10px 18px;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    font-size: 0.92rem;
    cursor: pointer;
    text-decoration: none;
    background: #2563eb;
    color: #fff;
  }
  .btn:hover { background: #1d4ed8; }
  .btn-secondary { background: #e2e8f0; color: #1e293b; margin-left: 8px; }
  .btn-secondary:hover { background: #cbd5e1; }
  .btn-danger { background: #dc2626; color: #fff; padding: 6px 12px; font-size: 0.85rem; }
  .btn-danger:hover { background: #b91c1c; }
  .toolbar {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
    justify-content: space-between;
    margin: 18px 0;
  }
  .search-form { display: flex; gap: 8px; flex: 1; max-width: 420px; }
  .search-form input { margin-bottom: 0; }
  table { border-collapse: collapse; width: 100%; margin-top: 10px; }
  th, td { border: 1px solid #e2e8f0; padding: 10px 12px; text-align: left; font-size: 0.92rem; }
  th { background: #f8fafc; font-weight: 600; color: #334155; }
  tr:nth-child(even) td { background: #fafcff; }
  .empty { text-align: center; padding: 30px; color: #64748b; }
  .actions-link { margin-top: 20px; display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
  .badge {
    display: inline-block;
    background: #eff6ff;
    color: #1d4ed8;
    border-radius: 999px;
    padding: 2px 10px;
    font-size: 0.82rem;
    font-weight: 600;
  }
`;

function renderHomePage(errorMsg = "") {
  const alertHtml = errorMsg
    ? `<div class="alert alert-error">${escapeHtml(errorMsg)}</div>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Student Record Management</title>
  <style>${SHARED_STYLES}</style>
</head>
<body>
  <div class="container">
    <h1>Student Record Management</h1>
    <p class="subtitle">Built with Node.js core <code>http</code> &amp; <code>fs</code> modules storing records in <code>students.json</code>.</p>
    ${alertHtml}
    <form method="POST" action="/add-student">
      <label for="name">Student Name</label>
      <input id="name" type="text" name="name" placeholder="Enter full name" required />

      <label for="roll">Roll Number</label>
      <input id="roll" type="text" name="roll" placeholder="e.g. 2503201000942" required />

      <label for="course">Course</label>
      <input id="course" type="text" name="course" placeholder="e.g. B.Tech CSE" required />

      <label for="email">Email</label>
      <input id="email" type="email" name="email" placeholder="student@college.edu" required />

      <button type="submit" class="btn">Add Student</button>
      <a href="/students" class="btn btn-secondary">View Student Records</a>
    </form>
  </div>
</body>
</html>`;
}

function renderStudentsPage(students, query) {
  const trimmedQuery = query.trim().toLowerCase();
  const indexed = students.map((student, index) => ({ student, index }));
  const filtered = trimmedQuery
    ? indexed.filter(({ student }) =>
        [student.name, student.roll, student.course, student.email]
          .map((v) => String(v ?? "").toLowerCase())
          .some((field) => field.includes(trimmedQuery))
      )
    : indexed;

  const tableBody =
    filtered.length === 0
      ? `<tr><td colspan="6" class="empty">No matching student records found.</td></tr>`
      : filtered
          .map(
            ({ student, index }, displayIdx) => `
          <tr>
            <td>${displayIdx + 1}</td>
            <td>${escapeHtml(student.name)}</td>
            <td>${escapeHtml(student.roll)}</td>
            <td>${escapeHtml(student.course)}</td>
            <td>${escapeHtml(student.email)}</td>
            <td>
              <form method="POST" action="/delete-student" style="display:inline;" onsubmit="return confirm('Delete this student record?');">
                <input type="hidden" name="index" value="${index}" />
                <button type="submit" class="btn btn-danger">Delete</button>
              </form>
            </td>
          </tr>`
          )
          .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Student Records</title>
  <style>${SHARED_STYLES}</style>
</head>
<body>
  <div class="container">
    <h1>Student Records <span class="badge">${filtered.length} / ${students.length}</span></h1>
    <p class="subtitle">Stored persistently in <code>students.json</code>.</p>

    <div class="toolbar">
      <form class="search-form" method="GET" action="/students">
        <input type="text" name="q" value="${escapeHtml(query)}" placeholder="Search by name, roll, course, or email..." />
        <button type="submit" class="btn">Search</button>
      </form>
      <a href="/api/students" class="btn btn-secondary">JSON API</a>
    </div>

    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Roll Number</th>
          <th>Course</th>
          <th>Email</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>${tableBody}</tbody>
    </table>

    <div class="actions-link">
      <a href="/" class="btn">Add Another Student</a>
      ${trimmedQuery ? `<a href="/students" class="btn btn-secondary">Clear Search</a>` : ""}
    </div>
  </div>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = parsedUrl.pathname;

  // Home page — display student form
  if (req.method === "GET" && pathname === "/") {
    return sendHtml(res, 200, renderHomePage());
  }

  // JSON API endpoint for quick testing
  if (req.method === "GET" && pathname === "/api/students") {
    return readStudents((err, students) => {
      if (err) return sendJson(res, 500, { error: "Failed to read student records" });
      sendJson(res, 200, { count: students.length, data: students });
    });
  }

  // Add student from form submission
  if (req.method === "POST" && pathname === "/add-student") {
    return collectRequestBody(req, (bodyErr, body) => {
      if (bodyErr) return sendHtml(res, 400, renderHomePage("Failed to read request body."));

      const data = querystring.parse(body);
      const newStudent = {
        name: String(data.name || "").trim(),
        roll: String(data.roll || "").trim(),
        course: String(data.course || "").trim(),
        email: String(data.email || "").trim()
      };

      if (!newStudent.name || !newStudent.roll || !newStudent.course || !newStudent.email) {
        return sendHtml(res, 400, renderHomePage("All fields are required."));
      }

      if (!/^\S+@\S+\.\S+$/.test(newStudent.email)) {
        return sendHtml(res, 400, renderHomePage("Please enter a valid email address."));
      }

      readStudents((readErr, students) => {
        if (readErr) return sendHtml(res, 500, renderHomePage("Unable to read student records."));

        const duplicate = students.some((s) => s.roll === newStudent.roll);
        if (duplicate) {
          return sendHtml(res, 400, renderHomePage(`Roll number "${newStudent.roll}" already exists.`));
        }

        students.push(newStudent);

        writeStudents(students, (writeErr) => {
          if (writeErr) {
            return sendHtml(res, 500, renderHomePage("Error saving student record."));
          }
          res.writeHead(302, { Location: "/students" });
          res.end();
        });
      });
    });
  }

  // Delete student by index
  if (req.method === "POST" && pathname === "/delete-student") {
    return collectRequestBody(req, (bodyErr, body) => {
      if (bodyErr) return sendHtml(res, 400, renderHomePage("Invalid request."));

      const data = querystring.parse(body);
      const idx = Number.parseInt(data.index, 10);

      readStudents((readErr, students) => {
        if (readErr) return sendHtml(res, 500, renderHomePage("Unable to read student records."));
        if (Number.isNaN(idx) || idx < 0 || idx >= students.length) {
          res.writeHead(302, { Location: "/students" });
          return res.end();
        }

        students.splice(idx, 1);
        writeStudents(students, (writeErr) => {
          if (writeErr) return sendHtml(res, 500, renderHomePage("Failed to delete student record."));
          res.writeHead(302, { Location: "/students" });
          res.end();
        });
      });
    });
  }

  // Display student records with optional search query (?q=)
  if (req.method === "GET" && pathname === "/students") {
    const query = parsedUrl.searchParams.get("q") || "";
    return readStudents((err, students) => {
      if (err) return sendHtml(res, 500, "<h1>500 — Unable to load student records</h1>");
      sendHtml(res, 200, renderStudentsPage(students, query));
    });
  }

  // Fallback 404
  sendHtml(
    res,
    404,
    `<!DOCTYPE html><html><head><title>404</title><style>${SHARED_STYLES}</style></head>
     <body><div class="container"><h1>404 — Page Not Found</h1>
     <p class="subtitle">The requested route does not exist.</p>
     <a class="btn" href="/">Go Home</a></div></body></html>`
  );
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
