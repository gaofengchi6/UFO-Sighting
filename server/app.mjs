import express from 'express';
import path from 'path';
import fs from 'fs';
import sightingRouter from './routers/sighting.js';
import { fileURLToPath } from 'url';

const app = express();
app.use(express.json());

const port = 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
const distExists = fs.existsSync(clientDistPath);
if (distExists) {
  app.use(express.static(clientDistPath));
}
app.use('/api/sightings', sightingRouter);

if (distExists) {
  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}


const server = app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server is running on http://localhost:${port}`);
});