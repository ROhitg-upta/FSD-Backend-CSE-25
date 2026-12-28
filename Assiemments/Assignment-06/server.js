import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const PAGES_DIR = path.join(__dirname, 'pages');

/**
 * Reads an HTML file from the pages directory using the fs module
 * and sends it as the HTTP response with the requested status code.
 */
function serveHtmlPage(res, fileName, statusCode = 200) {
  const filePath = path.join(PAGES_DIR, fileName);

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error(`Error reading ${fileName}:`, err.message);
      res.status(500).type('text/plain').send('Internal Server Error: Unable to load page.');
      return;
    }

    res.status(statusCode).type('html').send(data);
  });
}

// Home route
app.get('/', (req, res) => {
  serveHtmlPage(res, 'index.html');
});

// About route
app.get('/about', (req, res) => {
  serveHtmlPage(res, 'about.html');
});

// Contact route
app.get('/contact', (req, res) => {
  serveHtmlPage(res, 'contact.html');
});

// 404 fallback route for unmatched URLs
app.use((req, res) => {
  serveHtmlPage(res, '404.html', 404);
});

app.listen(PORT, () => {
  console.log(`Express HTML server running at http://localhost:${PORT}`);
  console.log(`Routes: / | /about | /contact`);
});
