// Day 08 — Create your own server using Node.js http module

import http from 'node:http';

const PORT = process.env.PORT || 3001;
const HOST = process.env.HOST || 'localhost';

const server = http.createServer((req, res) => {
  if (req.url === '/favicon.ico') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Day 08 — Node HTTP Server</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #f1f5f9; color: #0f172a; display: grid; place-items: center; min-height: 100vh; margin: 0; }
    .card { background: #fff; padding: 2rem 2.5rem; border-radius: 12px; box-shadow: 0 8px 24px rgba(15,23,42,.08); text-align: center; }
    h1 { margin: 0 0 8px; color: #1d4ed8; }
    p { margin: 4px 0; color: #475569; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Welcome to My Node.js Server</h1>
    <p><strong>Name:</strong> Rohit Kumar Gupta</p>
    <p><strong>Section:</strong> CSE-25 (25VA351)</p>
  </div>
</body>
</html>`);
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<h1>404 — Page Not Found</h1><a href="/">Go Home</a>');
});

server.listen(PORT, () => {
  console.log(`Server is running at http://${HOST}:${PORT}`);
});
