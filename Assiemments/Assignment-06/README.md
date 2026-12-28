# Assignment 06 — Express.js Server Serving HTML Files (`fs` Module)

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

## Objective
Create a simple Express.js server that:
- Serves HTML files using Node.js `fs` module (`fs.readFile`).
- Has routes `/`, `/about`, and `/contact`.
- Serves a separate HTML file for each route (plus a custom `404.html` fallback).

## Folder Structure
```text
Assignment-06/
├── pages/
│   ├── index.html      # Served on GET /
│   ├── about.html      # Served on GET /about
│   ├── contact.html    # Served on GET /contact
│   └── 404.html        # Served on unmatched routes (404)
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Setup & Run
```bash
npm install
npm start
```

Open in browser:
| Route | File Served | Status |
| --- | --- | --- |
| `http://localhost:3000/` | `pages/index.html` | `200 OK` |
| `http://localhost:3000/about` | `pages/about.html` | `200 OK` |
| `http://localhost:3000/contact` | `pages/contact.html` | `200 OK` |
| Any other route | `pages/404.html` | `404 Not Found` |

## Expected Console Output
```text
Express HTML server running at http://localhost:3000
Routes: / | /about | /contact
```

> Use a different port if `3000` is busy:
> - PowerShell: `$env:PORT=3001; npm start`
> - Bash: `PORT=3001 npm start`
