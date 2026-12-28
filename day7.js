import http from 'node:http';

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';

const server = http.createServer((req, res) => {
  if (req.url === '/favicon.ico') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === '/') {
    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Powered-By': 'Node.js HTTP Module'
    });
    res.end('Hello, World!\n');
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('404 Not Found\n');
});

server.listen(PORT, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});
