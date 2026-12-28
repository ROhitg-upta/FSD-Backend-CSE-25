import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const FILES_DIR = path.join(__dirname, 'files');

fs.mkdirSync(FILES_DIR, { recursive: true });

app.use(cors());
app.use(express.json());
app.use('/files', express.static(FILES_DIR));

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function listAvailableFiles() {
  const entries = fs.readdirSync(FILES_DIR, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => {
      const fullPath = path.join(FILES_DIR, entry.name);
      const stats = fs.statSync(fullPath);
      const encoded = encodeURIComponent(entry.name);
      return {
        name: entry.name,
        extension: path.extname(entry.name) || 'file',
        sizeBytes: stats.size,
        viewUrl: `/files/${encoded}`,
        downloadUrl: `/download/${encoded}`
      };
    });
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'static-file-server', cors: true, timestamp: new Date().toISOString() });
});

// JSON API to list static files
app.get('/api/files', (req, res) => {
  const files = listAvailableFiles();
  res.json({ count: files.length, data: files });
});

// Safe file download endpoint (prevents path traversal)
app.get('/download/:filename', (req, res, next) => {
  const safeName = path.basename(req.params.filename);
  const resolved = path.resolve(FILES_DIR, safeName);

  if (!resolved.startsWith(FILES_DIR + path.sep) || !fs.existsSync(resolved)) {
    return res.status(404).json({ error: 'File not found' });
  }

  // Use `root: FILES_DIR` so dotfiles are blocked inside files/ while allowing dot-folders in ancestor paths
  res.download(safeName, safeName, { root: FILES_DIR }, (err) => {
    if (err && !res.headersSent) {
      if (err.statusCode === 404) {
        return res.status(404).json({ error: 'File not found' });
      }
      next(err);
    }
  });
});

// Landing page listing all static files
app.get('/', (req, res) => {
  const files = listAvailableFiles();
  const rows =
    files.length === 0
      ? '<tr><td colspan="4" style="text-align:center;color:#64748b;padding:24px;">No files available in <code>files/</code>.</td></tr>'
      : files
          .map(
            (f) => `
          <tr>
            <td>${escapeHtml(f.name)}</td>
            <td>${escapeHtml(f.extension)}</td>
            <td>${f.sizeBytes} B</td>
            <td>
              <a class="btn" href="${escapeHtml(f.viewUrl)}">View</a>
              <a class="btn btn-secondary" href="${escapeHtml(f.downloadUrl)}">Download</a>
            </td>
          </tr>`
          )
          .join('');

  res.status(200).type('html').send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Assignment 5 — Static File Server</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, -apple-system, sans-serif; background: #f1f5f9; color: #0f172a; padding: 40px 20px; }
    .container { max-width: 820px; margin: 0 auto; background: #fff; padding: 28px 32px; border-radius: 12px; box-shadow: 0 8px 24px rgba(15,23,42,.08); }
    h1 { font-size: 1.65rem; margin-bottom: 6px; }
    p { color: #64748b; margin-bottom: 20px; font-size: 0.95rem; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #e2e8f0; padding: 10px 12px; text-align: left; font-size: 0.92rem; }
    th { background: #f8fafc; }
    .btn { display: inline-block; background: #2563eb; color: #fff; text-decoration: none; padding: 5px 12px; border-radius: 6px; font-size: 0.85rem; margin-right: 6px; }
    .btn-secondary { background: #e2e8f0; color: #0f172a; }
    .meta { margin-top: 18px; font-size: 0.88rem; color: #475569; }
    .meta a { color: #2563eb; }
  </style>
</head>
<body>
  <div class="container">
    <h1>CORS &amp; Static File Server</h1>
    <p>Express.js server serving files from <code>/files</code> with CORS enabled.</p>
    <table>
      <thead>
        <tr><th>File</th><th>Type</th><th>Size</th><th>Actions</th></tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="meta">
      JSON API: <a href="/api/files">/api/files</a> &bull; Health: <a href="/api/health">/api/health</a>
    </div>
  </div>
</body>
</html>`);
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
