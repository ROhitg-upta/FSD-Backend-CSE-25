# Assignment 08 — MongoDB CRUD Operations (`studentDB.students`)

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

## Objective
Perform the following operations on the `studentDB.students` collection:
1. **Insert** 5 student records (`insertMany`).
2. **Find** all students older than 20 (`{ age: { $gt: 20 } }`).
3. **Update** a student's age using `$set` (`updateOne`).
4. **Delete** one student (`deleteOne`).

## Folder Structure
```text
Assignment-08/
├── data/
│   └── students.json     # 5 sample student records
├── .env.example          # Environment configuration template
├── .gitignore
├── crud.js               # Node.js MongoDB driver CRUD runner
├── mongosh-crud.js       # Direct mongosh script for lab execution
├── package.json
├── package-lock.json
└── README.md
```

## Quick Commands (`mongosh`)
```javascript
use studentDB

// 1. Insert 5 records
db.students.insertMany([
  { name: "Rohit Kumar Gupta", rollNo: "2503201000942", age: 20, course: "B.Tech", branch: "CSE", email: "rohit.25b01010675@abes.ac.in" },
  { name: "Aarav Sharma",      rollNo: "2503201000901", age: 19, course: "B.Tech", branch: "CSE", email: "aarav.sharma@example.edu" },
  { name: "Priya Verma",       rollNo: "2503201000914", age: 21, course: "B.Tech", branch: "CSE", email: "priya.verma@example.edu" },
  { name: "Kabir Singh",       rollNo: "2503201000928", age: 22, course: "B.Tech", branch: "IT",  email: "kabir.singh@example.edu" },
  { name: "Ananya Patel",      rollNo: "2503201000935", age: 23, course: "B.Tech", branch: "CSE-DS", email: "ananya.patel@example.edu" }
])

// 2. Find all students older than 20
db.students.find({ age: { $gt: 20 } })

// 3. Update a student's age using $set
db.students.updateOne({ rollNo: "2503201000942" }, { $set: { age: 21 } })

// 4. Delete one student
db.students.deleteOne({ rollNo: "2503201000901" })
```

Or run the script file directly:
```bash
mongosh --file mongosh-crud.js
```

## Run with Node.js
```bash
npm install
Copy-Item .env.example .env   # Linux/macOS: cp .env.example .env
npm start                     # Run CRUD demo
npm run reset-run             # Remove sample records first and re-run cleanly
```

## Expected Summary (when MongoDB is running)
- **Step 1 (`insertMany`)**: Inserts 5 students (ages 19, 20, 21, 22, 23).
- **Step 2 (`age > 20`)**: Returns 3 students — Priya Verma (21), Kabir Singh (22), Ananya Patel (23).
- **Step 3 (`$set`)**: Updates Rohit Kumar Gupta's age from `20` to `21`.
- **Step 4 (`deleteOne`)**: Deletes Aarav Sharma (`2503201000901`), leaving 4 students.
