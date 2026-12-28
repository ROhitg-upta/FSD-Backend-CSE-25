# Assignment 1 — Student Record Management (Node.js `http` + `fs`)

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

A raw Node.js HTTP web application (no Express) that lets users add, view, search, and delete student records stored persistently in `students.json`.

## Features & Enhancements Added
- Safe absolute path resolution (`path.join(__dirname, 'students.json')`) so the server runs from any directory
- HTML escaping (`escapeHtml`) to prevent XSS when rendering user inputs
- Input validation (required fields, email format, duplicate roll number check)
- Search support (`GET /students?q=...`), delete support (`POST /delete-student`), and JSON endpoint (`GET /api/students`)
- Clean responsive UI and proper `package.json` (`npm start`)

## Routes
| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | Add Student HTML form |
| `POST` | `/add-student` | Validates & saves student record to `students.json` |
| `GET` | `/students` | View & search all students (`?q=keyword`) |
| `POST` | `/delete-student` | Delete a student record |
| `GET` | `/api/students` | Return all records as JSON |

## Run
```bash
npm start
```
Open `http://localhost:3000`.
