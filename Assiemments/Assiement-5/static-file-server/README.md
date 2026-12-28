# Assignment 5 — Express CORS & Static File Server

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

CORS-enabled Express.js server that serves static assets from `files/`, provides a JSON file listing API, and offers a path-traversal-safe download endpoint.

## Bugs Fixed & Enhancements Added
- Added proper `package.json`, `package-lock.json`, and `.gitignore` *(original empty typo files `pakage.json` / `pakage.lock.json` were left untouched)*
- Created the missing `files/` directory with sample static files (`welcome.txt`, `sample.json`, `demo.html`)
- Switched to safe absolute path (`path.join(__dirname, 'files')`)
- Added landing page (`GET /`), JSON listing (`GET /api/files`), safe download (`GET /download/:filename`), health check (`GET /api/health`), and `404` handler

## Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | HTML file browser dashboard |
| `GET` | `/api/files` | JSON list of available static files |
| `GET` | `/api/health` | Server health & CORS status |
| `GET` | `/files/:name` | Serve static file directly |
| `GET` | `/download/:name` | Download file safely as attachment |

## Run
```bash
npm install
npm start
```
Open `http://localhost:5000`.
