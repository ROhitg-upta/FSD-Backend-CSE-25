# FSD Workshop-I (`25VA351`) — Experiments Directory

Repository: [ROhitg-upta/FSD-Backend-CSE-25](https://github.com/ROhitg-upta/FSD-Backend-CSE-25)  
Course: B.Tech Semester III — CSE-25

## Syllabus Checklist (Experiments 1–10)

| Exp No. | Syllabus Requirement | Location | Status |
| --- | --- | --- | --- |
| **1** | Custom `EventEmitter` (`greet`/`exit`), DOM-like event handling, event loop (`setTimeout`, `setImmediate`, `process.nextTick`) | [`Exp-01.js`](./Exp-01.js) | Partial (Parts 1–2 present; Part 3 event-loop visualization not in `Exp-01.js`) |
| **2** | Perform CRUD operations on files using `fs` module | Root: [`Day-06.js`](../Day-06.js) / [`Day-07.js`](../Day-07.js) | Exists outside `Experiment/` (left in root; `Assiemments/Assignment-02` is a 100-Products REST API, so left there) |
| **3** | Basic HTTP server using `http.createServer()` returning "Hello World", headers + status code | [`Exp-03.js`](./Exp-03.js) | Present (note: `day7.js` at root also implements a clean Hello World server) |
| **4** | Set up a basic GraphQL API using `express-graphql` | — | Pending (`Assiemments/Assiement-4` is Campus Help Desk CRUD app, so left there) |
| **5** | Create routes that handle `GET`, `POST`, `PUT`, `DELETE` in Node.js | — | Pending in `Experiment/` (`Assiemments/Assignment-02` covers Express `GET/POST/PUT/DELETE` for `/products`; `Assiemments/Assiement-5` is CORS/static setup) |
| **6** | Express.js server serving separate HTML files (`/`, `/about`, `/contact`) via `fs` module | [`Exp-06/`](./Exp-06) | Complete |
| **7** | MongoDB setup (local or Atlas); create database `studentDB` & collection `students` | [`Exp-07/`](./Exp-07) | Complete |
| **8** | `studentDB.students` CRUD: insert 5 records, find `age > 20`, update with `$set`, delete 1 | [`Exp-08/`](./Exp-08) | Complete |
| **9** | REST API with Express & MongoDB (`POST/GET/PUT/DELETE /students`) | [`Exp-09/`](./Exp-09) | Complete |
| **10** | Push MongoDB + Express project to GitHub (`README.md`, `.gitignore`, clean structure) | [`Exp-10/`](./Exp-10) | Complete |

## Folders Added Here (`Exp-06` to `Exp-10`)
- **`Exp-06/`** — Express + `fs.readFile` multi-page HTML server (`/`, `/about`, `/contact`, `404`)
- **`Exp-07/`** — MongoDB setup guide (`studentDB.students`), `setup.js`, `mongosh-commands.js`
- **`Exp-08/`** — MongoDB CRUD runner (`crud.js`), `mongosh-crud.js`, `data/students.json`
- **`Exp-09/`** — Express + Mongoose Student REST API + Postman collection
- **`Exp-10/`** — Clean, GitHub-ready `student-management-api` project + `docs/GIT_WORKFLOW.md` + Postman collection
