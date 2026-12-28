import express from 'express';
import fs from 'fs';
import path from 'path';
import cors from 'cors';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'requests.json');
const FRONTEND_DIR = path.join(__dirname, '..', 'frontend');

const VALID_PRIORITIES = ['Low', 'Medium', 'High'];
const VALID_STATUSES = ['Open', 'In Progress', 'Resolved'];
const VALID_CATEGORIES = ['Academic', 'Hostel', 'Transport', 'Mess', 'Infrastructure', 'Other'];

app.use(cors());
app.use(express.json());
app.use(express.static(FRONTEND_DIR));

function readRequests() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, '[]', 'utf8');
      return [];
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    if (!raw.trim()) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => ({ ...item, status: item.status || 'Open' }));
  } catch (error) {
    console.error('Error reading requests.json:', error.message);
    throw new Error('Failed to read requests data store');
  }
}

function writeRequests(requests) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(requests, null, 2), 'utf8');
}

function parseId(param) {
  const id = Number.parseInt(param, 10);
  return Number.isNaN(id) || id <= 0 ? null : id;
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'campus-help-desk', timestamp: new Date().toISOString() });
});

// GET all requests (supports ?search=&category=&priority=&status=)
app.get('/api/requests', (req, res, next) => {
  try {
    let requests = readRequests();
    const { search, category, priority, status } = req.query;

    if (typeof category === 'string' && category.trim()) {
      requests = requests.filter((r) => r.category.toLowerCase() === category.trim().toLowerCase());
    }

    if (typeof priority === 'string' && priority.trim()) {
      requests = requests.filter((r) => r.priority.toLowerCase() === priority.trim().toLowerCase());
    }

    if (typeof status === 'string' && status.trim()) {
      requests = requests.filter((r) => (r.status || 'Open').toLowerCase() === status.trim().toLowerCase());
    }

    if (typeof search === 'string' && search.trim()) {
      const keyword = search.trim().toLowerCase();
      requests = requests.filter(
        (r) =>
          String(r.studentName || '').toLowerCase().includes(keyword) ||
          String(r.email || '').toLowerCase().includes(keyword) ||
          String(r.problemDescription || '').toLowerCase().includes(keyword) ||
          String(r.category || '').toLowerCase().includes(keyword)
      );
    }

    res.json(requests);
  } catch (error) {
    next(error);
  }
});

// GET single request by ID
app.get('/api/requests/:id', (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid request ID' });
    }

    const requests = readRequests();
    const request = requests.find((r) => r.id === id);
    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    res.json(request);
  } catch (error) {
    next(error);
  }
});

// POST create a new request
app.post('/api/requests', (req, res, next) => {
  try {
    const body = req.body ?? {};
    const studentName = String(body.studentName || '').trim();
    const email = String(body.email || '').trim();
    const category = String(body.category || '').trim();
    const problemDescription = String(body.problemDescription || '').trim();
    const priority = String(body.priority || '').trim();
    const status = body.status ? String(body.status).trim() : 'Open';

    if (!studentName || !email || !category || !problemDescription || !priority) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address' });
    }

    if (!VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({ error: `Category must be one of: ${VALID_CATEGORIES.join(', ')}` });
    }

    if (!VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: `Priority must be one of: ${VALID_PRIORITIES.join(', ')}` });
    }

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${VALID_STATUSES.join(', ')}` });
    }

    const requests = readRequests();
    const newId = requests.length > 0 ? Math.max(...requests.map((r) => r.id)) + 1 : 1;

    const newRequest = {
      id: newId,
      studentName,
      email,
      category,
      problemDescription,
      priority,
      status,
      createdAt: new Date().toISOString()
    };

    requests.push(newRequest);
    writeRequests(requests);

    res.status(201).json(newRequest);
  } catch (error) {
    next(error);
  }
});

// PUT update a request by ID
app.put('/api/requests/:id', (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid request ID' });
    }

    const body = req.body ?? {};
    const requests = readRequests();
    const index = requests.findIndex((r) => r.id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Request not found' });
    }

    const existing = requests[index];
    const studentName = body.studentName !== undefined ? String(body.studentName).trim() : existing.studentName;
    const email = body.email !== undefined ? String(body.email).trim() : existing.email;
    const category = body.category !== undefined ? String(body.category).trim() : existing.category;
    const problemDescription =
      body.problemDescription !== undefined
        ? String(body.problemDescription).trim()
        : existing.problemDescription;
    const priority = body.priority !== undefined ? String(body.priority).trim() : existing.priority;
    const status = body.status !== undefined ? String(body.status).trim() : existing.status || 'Open';

    if (!studentName || !email || !category || !problemDescription || !priority) {
      return res.status(400).json({ error: 'Fields cannot be empty' });
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address' });
    }

    if (!VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({ error: `Category must be one of: ${VALID_CATEGORIES.join(', ')}` });
    }

    if (!VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: `Priority must be one of: ${VALID_PRIORITIES.join(', ')}` });
    }

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${VALID_STATUSES.join(', ')}` });
    }

    const updatedRequest = {
      ...existing,
      studentName,
      email,
      category,
      problemDescription,
      priority,
      status,
      updatedAt: new Date().toISOString()
    };

    requests[index] = updatedRequest;
    writeRequests(requests);

    res.json(updatedRequest);
  } catch (error) {
    next(error);
  }
});

// DELETE a request by ID
app.delete('/api/requests/:id', (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid request ID' });
    }

    const requests = readRequests();
    const index = requests.findIndex((r) => r.id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Request not found' });
    }

    const [deleted] = requests.splice(index, 1);
    writeRequests(requests);

    res.json({ message: 'Request deleted successfully', data: deleted });
  } catch (error) {
    next(error);
  }
});

// 404 handler for unknown API routes
app.use('/api', (req, res) => {
  res.status(404).json({ error: `API route not found: ${req.method} ${req.originalUrl}` });
});

// Centralized error handler
app.use((err, req, res, _next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }
  console.error('Unhandled error:', err.message);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Campus Help Desk running on http://localhost:${PORT}`);
});
