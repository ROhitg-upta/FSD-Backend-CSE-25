# Assignment 09 — Student REST API (Express.js + MongoDB)

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

## Objective
Create a REST API using Express.js and MongoDB (`studentDB.students`):
- `POST /students` — Add a new student
- `GET /students` — Retrieve all students
- `PUT /students/:id` — Update a student by ID
- `DELETE /students/:id` — Delete a student

*(Also includes `GET /students/:id` and `GET /` health/info endpoint.)*

## Folder Structure
```text
Assignment-09/
├── postman/
│   └── Student-REST-API.postman_collection.json
├── src/
│   ├── config/
│   │   └── db.js                   # Mongoose connection helper
│   ├── controllers/
│   │   └── studentController.js    # CRUD request handlers
│   ├── models/
│   │   └── Student.js              # Mongoose Student schema
│   ├── routes/
│   │   └── studentRoutes.js        # Express Router for /students
│   ├── app.js                      # Express app & error middleware
│   └── server.js                   # Entry point & graceful shutdown
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Setup & Run
```bash
npm install
Copy-Item .env.example .env   # Linux/macOS: cp .env.example .env
# Ensure MongoDB is running locally OR set MongoDB Atlas URI in .env
npm start
```

## API Endpoints
| Method | Endpoint | Description | Success Status |
| --- | --- | --- | --- |
| `GET` | `/` | API status & endpoint list | `200 OK` |
| `POST` | `/students` | Add a new student | `201 Created` |
| `GET` | `/students` | Retrieve all students | `200 OK` |
| `GET` | `/students/:id` | Retrieve one student by ID | `200 OK` |
| `PUT` | `/students/:id` | Update a student by ID | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by ID | `200 OK` |

## Testing Examples (`curl`)
```bash
# 1. Create a student
curl -X POST http://localhost:5000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Rohit Kumar Gupta","rollNo":"2503201000942","age":20,"course":"B.Tech","branch":"CSE","email":"rohit.25b01010675@abes.ac.in"}'

# 2. Get all students
curl http://localhost:5000/students

# 3. Update student by ID
curl -X PUT http://localhost:5000/students/<STUDENT_ID> \
  -H "Content-Type: application/json" \
  -d '{"age":21}'

# 4. Delete student by ID
curl -X DELETE http://localhost:5000/students/<STUDENT_ID>
```

You can also import [`postman/Student-REST-API.postman_collection.json`](./postman/Student-REST-API.postman_collection.json) directly into **Postman**.
