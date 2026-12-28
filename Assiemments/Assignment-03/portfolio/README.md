# Assignment 03 — Portfolio Static Server (Express.js)

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

Express.js server serving the static portfolio website inside `public/`.

## Enhancements Added
- Safe absolute path resolution (`path.join(__dirname, 'public')`) using `fileURLToPath`
- Configurable `PORT` via `process.env.PORT || 3000`
- Health endpoint (`GET /api/health`) and `404` fallback handler
- Proper `.gitignore` and documentation

## Run
```bash
npm install
npm start
```
Open `http://localhost:3000`.
