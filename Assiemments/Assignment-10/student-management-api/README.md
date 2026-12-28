# Student Management API (Assignment 10 — GitHub-Ready Project)

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

A clean, modular, GitHub-ready REST API built with **Express.js** and **MongoDB (Mongoose)** featuring proper `.gitignore`, environment configuration template, structured error handling, query filtering, Postman collection, and comprehensive documentation.

## Features
- Full CRUD operations on `studentDB.students`
- Query filtering by `course`, `branch`, `minAge`, and `search` (name / rollNo / email)
- Input validation via Mongoose schema + ObjectId validation middleware
- Centralized error handler for JSON parse errors, validation errors, and duplicate `rollNo` (`409`)
- Health check endpoint (`GET /api/health`) reporting live database status
- Graceful shutdown on `SIGINT` / `SIGTERM`
- Production-clean Git hygiene (`.gitignore`, `.env.example`, modular folders, `docs/GIT_WORKFLOW.md`)

## Tech Stack
- **Runtime:** Node.js (ES Modules)
- **Framework:** Express.js v5
- **Database:** MongoDB + Mongoose v8
- **Utilities:** `cors`, `dotenv`

## Clean Folder Structure
```text
Assignment-10/
└── student-management-api/
    ├── docs/
    │   └── GIT_WORKFLOW.md
    ├── postman/
    │   └── Student-Management-API.postman_collection.json
    ├── src/
    │   ├── config/
    │   │   └── db.js                   # MongoDB connection & disconnect helpers
    │   ├── controllers/
    │   │   └── studentController.js    # Business logic for CRUD & filters
    │   ├── middleware/
    │   │   ├── errorHandler.js         # 404 & centralized error handler
    │   │   └── validateObjectId.js     # MongoDB ObjectId validator
    │   ├── models/
    │   │   └── Student.js              # Mongoose Student schema & indexes
    │   ├── routes/
    │   │   └── studentRoutes.js        # /api/students route definitions
    │   ├── app.js                      # Express app factory
    │   └── server.js                   # Server bootstrap & graceful shutdown
    ├── .env.example
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    └── README.md
```

## Prerequisites
- Node.js 18+
- MongoDB Community Server (local) **or** MongoDB Atlas URI
- Git

## Installation & Setup
```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
Copy-Item .env.example .env   # Linux/macOS: cp .env.example .env

# 3. Verify syntax
npm run check

# 4. Run the server
npm start                     # or `npm run dev` for watch mode
```

## Environment Variables
| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `5000` | Port for the Express HTTP server |
| `NODE_ENV` | `development` | Environment mode (`development` / `production` / `test`) |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/studentDB` | Local or Atlas MongoDB URI |
| `CORS_ORIGIN` | `*` | Allowed CORS origin(s) |

## API Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | API metadata & endpoint guide |
| `GET` | `/api/health` | Server health and MongoDB connection state |
| `GET` | `/api/students` | List students (supports `?course=`, `?branch=`, `?minAge=`, `?search=`) |
| `GET` | `/api/students/:id` | Get a single student by MongoDB `_id` |
| `POST` | `/api/students` | Create a new student (`201 Created`) |
| `PUT` | `/api/students/:id` | Update an existing student by `_id` |
| `DELETE` | `/api/students/:id` | Delete a student by `_id` |

### Sample Request Body (`POST /api/students`)
```json
{
  "name": "Rohit Kumar Gupta",
  "rollNo": "2503201000942",
  "age": 20,
  "course": "B.Tech",
  "branch": "CSE",
  "email": "rohit.25b01010675@abes.ac.in"
}
```

### Sample `curl` Tests
```bash
curl http://localhost:5000/api/health
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Rohit Kumar Gupta","rollNo":"2503201000942","age":20,"course":"B.Tech","branch":"CSE","email":"rohit.25b01010675@abes.ac.in"}'
curl "http://localhost:5000/api/students?course=B.Tech&minAge=18"
```

## Postman Collection
Import [`postman/Student-Management-API.postman_collection.json`](./postman/Student-Management-API.postman_collection.json) to test all routes quickly.

## GitHub Submission Checklist
See [`docs/GIT_WORKFLOW.md`](./docs/GIT_WORKFLOW.md) for `.gitignore` checks and commit/push steps.
- `node_modules/` and `.env` are excluded via `.gitignore`.
- Code is organized cleanly under `src/`.
- Documentation (`README.md`) and `.env.example` are included.

## Author
**Rohit Kumar Gupta** — B.Tech CSE-25 (`2503201000942`)  
Repository: [ROhitg-upta/FSD-Backend-CSE-25](https://github.com/ROhitg-upta/FSD-Backend-CSE-25)
