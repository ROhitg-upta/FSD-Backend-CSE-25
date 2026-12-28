# Experiment 03 — Basic HTTP Server (`http.createServer()`)

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

## Objective
Create a basic HTTP server using `http.createServer()` that:
- Responds with **`Hello World`**.
- Returns explicit HTTP headers (`Content-Type`, `X-Powered-By`, `X-Course`).
- Returns status code **`200`** (and `404` for unknown routes).

## Folder Structure
```text
Exp-03/
├── package.json
├── README.md
└── server.js
```

## Run & Test
```bash
npm start
```

Test headers and status code:
```bash
curl -i http://127.0.0.1:3000/
```

Expected response headers:
```text
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
X-Powered-By: Node.js HTTP Module
X-Course: FSD-Workshop-I-25VA351

Hello World
```
