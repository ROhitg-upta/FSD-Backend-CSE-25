// Day 09 — HTTP server with HTML home route, JSON info route, and 404 handling

import http from 'node:http';

const PORT = process.env.PORT || 8000;
const HOST = process.env.HOST || 'localhost';

const server = http.createServer((req, res) => {
  if (req.url === '/favicon.ico') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Day 09 — HTTP Module Server</title>
</head>
<body style="font-family:system-ui,sans-serif;padding:40px;">
  <h1>Response from Node.js HTTP Server (Day 09)</h1>
  <p>Method: <code>${req.method}</code> | URL: <code>${req.url}</code></p>
  <p>JSON Info Endpoint: <a href="/api/info">/api/info</a></p>
</body>
</html>`);
    return;
  }

  if (req.method === 'GET' && req.url === '/api/info') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(
      JSON.stringify(
        {
          status: 'ok',
          server: 'HTTPMODULE Day-09',
          course: 'FSD Workshop-I (25VA351)',
          method: req.method,
          url: req.url,
          timestamp: new Date().toISOString()
        },
        null,
        2
      )
    );
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ error: `Route not found: ${req.method} ${req.url}` }));
});

server.listen(PORT, () => {
  console.log(`Server is running at http://${HOST}:${PORT}`);
});
