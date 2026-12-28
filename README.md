# FSD-Backend-CSE-25

Full Stack Development Workshop-I (**`25VA351`**) — B.Tech Semester III (**CSE-25**), ABES Engineering College.

**Author:** Rohit Kumar Gupta (`2503201000942`)  
**Repository:** [ROhitg-upta/FSD-Backend-CSE-25](https://github.com/ROhitg-upta/FSD-Backend-CSE-25)

## Repository Structure

```text
FSD-Backend-CSE-25/
├── Experiment/         # All 10 syllabus lab experiments (Exp-01 to Exp-10)
├── Assiemments/        # 5 coursework assignments (Assignment-1 to Assiement-5)
├── HTTPMODULE/         # Core Node.js HTTP server practice (Day-08, Day-09)
├── app.js              # Functions (sync, async arrow, callbacks, rest args)
├── day-01.html         # Browser runner for Day-03 async/await script
├── Day-02.html         # Browser runner for Day-02 Promises script
├── Day-02.js           # Callbacks & Promises examples
├── Day-03.js           # Async/await + studentdata.json loader (Node & browser)
├── day3.js             # Simulated async API fetch with try/catch
├── Day-04.js           # Event loop execution order demo
├── Day-05.js           # EventEmitter (.on / .once) lab practice
├── Day-06.js           # Callback-based fs CRUD operations
├── Day-07.js           # Promise-based fs/promises CRUD operations
├── day7.js             # Minimal Node.js HTTP Hello World server
├── index.html          # Personal profile page
├── styles.css          # Responsive styles for index.html
├── studentdata.json    # Sample 10-student JSON dataset
├── package.json        # Root ES module scripts
└── .gitignore
```

## Main Sections
- **[`Experiment/`](./Experiment/README.md)** — All 10 official syllabus experiments (`Exp-01` through `Exp-10`), from EventEmitter and `fs` CRUD to GraphQL (`express-graphql`), MongoDB setup/CRUD, and Express + MongoDB REST APIs.
- **[`Assiemments/`](./Assiemments/README.md)** — 5 complete project assignments (`Assignment-1/student-record-manager`, `Assignment-02/100 Products`, `Assignment-03/portfolio`, `Assiement-4/campus-help-desk`, `Assiement-5/static-file-server`).
- **`HTTPMODULE/`** — Core Node.js `http` servers (`Day-08.js` on port `3001`, `Day-09.js` on port `8000`).

## Running Root Practice Scripts
```bash
npm start          # Runs app.js
npm run day-02     # Callbacks & Promises
npm run day-03     # Async/await loading studentdata.json
npm run day3       # Simulated async API fetch
npm run day-04     # Event loop order
npm run day-05     # EventEmitter
npm run day-06     # fs callback CRUD (cleans up temp file)
npm run day-07     # fs/promises CRUD (cleans up temp file)
npm run day7       # Basic HTTP server on port 3000
```

Running `HTTPMODULE` servers:
```bash
cd HTTPMODULE
npm start          # Day-08.js (http://localhost:3001)
npm run day-09     # Day-09.js (http://localhost:8000)
```
