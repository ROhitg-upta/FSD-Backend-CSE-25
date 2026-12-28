# Assignment 4 — Campus Help Desk (Full-Stack CRUD App)

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

Full-stack ticket management application built with **Express.js** (`requests.json` persistence) and a responsive HTML/CSS/JS frontend.

## Bugs Fixed & Enhancements Added
- Fixed broken `backend/package.json` dependency versions (`"^..."` → valid `express@^5.2.1` and `cors@^2.8.5`) and regenerated `package-lock.json`
- Backend now serves `frontend/index.html` directly at `http://localhost:3000`
- Added request `status` workflow (`Open`, `In Progress`, `Resolved`)
- Added query filtering (`?search=`, `?category=`, `?priority=`, `?status=`) and live stats cards
- Fixed XSS vulnerability in frontend rendering (`escapeHtml`) and added proper `res.ok` error checking
- Added backend validation (`email`, `category`, `priority`, `status`, `:id`) and graceful JSON file error handling

## Run
```bash
cd backend
npm install
npm start
```
Open `http://localhost:3000`.
