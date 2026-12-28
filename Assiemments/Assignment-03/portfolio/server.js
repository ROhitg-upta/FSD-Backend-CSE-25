import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// Serve all static assets from public folder using absolute path
app.use(express.static(PUBLIC_DIR));

// Lightweight health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'portfolio-server', timestamp: new Date().toISOString() });
});

// Explicit root route fallback
app.get('/', (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

// 404 handler for unmatched routes
app.use((req, res) => {
  res.status(404).type('text/plain').send('404 - Page Not Found');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
