import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const PUBLIC_FILES = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/icon.svg', 'icon.svg'],
  ['/manifest.json', 'manifest.json'],
  ['/sw.js', 'sw.js'],
]);

app.get(Array.from(PUBLIC_FILES.keys()), (req, res) => {
  const file = PUBLIC_FILES.get(req.path);
  res.sendFile(path.join(__dirname, file));
});

app.use((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.status(404).end();
  }
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`CBTMaster server running at http://${HOST}:${PORT}`);
});
