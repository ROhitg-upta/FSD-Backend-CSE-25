# Experiment 02 — File CRUD Operations (`fs` Module)

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

## Objective
Perform **Create, Read, Update, and Delete (CRUD)** operations on files using Node.js built-in `fs` (`node:fs/promises`) module.

## Folder Structure
```text
Exp-02/
├── crud.js        # Performs CREATE, READ, UPDATE, DELETE on data/student.txt
├── package.json
└── README.md
```

## Operations Covered
| Operation | Method Used | Action |
| --- | --- | --- |
| **Create** | `fs.writeFile()` | Creates `data/student.txt` with student details |
| **Read** | `fs.readFile()` | Reads and displays file content |
| **Update** | `fs.appendFile()` | Appends subject information and re-reads file |
| **Delete** | `fs.unlink()` | Deletes `data/student.txt` and verifies removal |

## Run
```bash
npm start
```
*(No external npm packages required — uses Node.js built-in `fs/promises` and `path`.)*
