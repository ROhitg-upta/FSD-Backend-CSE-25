import http from 'node:http';
import { pathToFileURL } from 'node:url';

const PORT = process.env.PORT || 3000;

let nextId = 3;
let items = [
  { id: 1, title: 'Learn Node.js HTTP Module', status: 'completed' },
  { id: 2, title: 'Build GET, POST, PUT, DELETE routes', status: 'in-progress' }
];

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload, null, 2));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk.toString();
    });
    req.on('end', () => {
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

export function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = url.pathname;
    const method = req.method;

    // Root route — API info
    if (method === 'GET' && pathname === '/') {
      sendJson(res, 200, {
        message: 'Node.js HTTP CRUD Routes Server',
        routes: {
          list: 'GET /items',
          getOne: 'GET /items/:id',
          create: 'POST /items',
          update: 'PUT /items/:id',
          remove: 'DELETE /items/:id'
        }
      });
      return;
    }

    // Collection route: /items
    if (pathname === '/items') {
      if (method === 'GET') {
        sendJson(res, 200, { count: items.length, data: items });
        return;
      }

      if (method === 'POST') {
        try {
          const body = await readJsonBody(req);
          if (!body.title || typeof body.title !== 'string') {
            sendJson(res, 400, { error: 'Field "title" (string) is required' });
            return;
          }
          const newItem = {
            id: nextId++,
            title: body.title.trim(),
            status: body.status || 'pending'
          };
          items.push(newItem);
          sendJson(res, 201, { message: 'Item created', data: newItem });
        } catch (err) {
          sendJson(res, 400, { error: err.message });
        }
        return;
      }

      res.setHeader('Allow', 'GET, POST');
      sendJson(res, 405, { error: `Method ${method} not allowed on /items` });
      return;
    }

    // Item route: /items/:id
    const match = pathname.match(/^\/items\/(\d+)$/);
    if (match) {
      const id = Number(match[1]);
      const index = items.findIndex((item) => item.id === id);

      if (method === 'GET') {
        if (index === -1) {
          sendJson(res, 404, { error: 'Item not found' });
          return;
        }
        sendJson(res, 200, { data: items[index] });
        return;
      }

      if (method === 'PUT') {
        if (index === -1) {
          sendJson(res, 404, { error: 'Item not found' });
          return;
        }
        try {
          const body = await readJsonBody(req);
          if (body.title === undefined && body.status === undefined) {
            sendJson(res, 400, { error: 'Provide "title" or "status" to update' });
            return;
          }
          items[index] = {
            ...items[index],
            ...(body.title !== undefined ? { title: String(body.title).trim() } : {}),
            ...(body.status !== undefined ? { status: String(body.status) } : {})
          };
          sendJson(res, 200, { message: 'Item updated', data: items[index] });
        } catch (err) {
          sendJson(res, 400, { error: err.message });
        }
        return;
      }

      if (method === 'DELETE') {
        if (index === -1) {
          sendJson(res, 404, { error: 'Item not found' });
          return;
        }
        const [deleted] = items.splice(index, 1);
        sendJson(res, 200, { message: 'Item deleted', data: deleted });
        return;
      }

      res.setHeader('Allow', 'GET, PUT, DELETE');
      sendJson(res, 405, { error: `Method ${method} not allowed on /items/${id}` });
      return;
    }

    sendJson(res, 404, { error: `Route not found: ${method} ${pathname}` });
  });
}

const isDirectRun =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
  const server = createServer();
  server.listen(PORT, () => {
    console.log(`Node.js CRUD server running at http://localhost:${PORT}`);
  });
}
