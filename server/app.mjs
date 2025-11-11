/**
 * @file Express application entry point.
 * Mounts static client assets (if present) and API routers.
 * Exports a configured Express application instance for use by a server launcher 
 * (e.g., bin/www) or tests.
 *
 * @module app
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import sightingRouter from './routers/sighting.js';
import statsRouter from './routers/stats.js';
import { fileURLToPath } from 'url';

const app = express();
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
const distExists = fs.existsSync(clientDistPath);

// Swagger
const swaggerJSDoc = require('swagger-jsdoc');

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Express API for JSONPlaceholder',
    version: '1.0.0',
  },
};

const options = {
  swaggerDefinition,
  // Paths to files containing OpenAPI definitions
  apis: ['.server/routers/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);
const swaggerUi = require('swagger-ui-express');

/**
 * Serve static client assets if a build exists.
 */
if (distExists) {
  app.use(express.static(clientDistPath));
}

/**
 * API: Sightings endpoints.
 *
 * Base path: /api/sightings
 * - GET /api/sightings
 */
app.use('/api/sightings', sightingRouter);

/**
 * API: Stats endpoints.
 *
 * Base path: /api/stats
 * - GET /api/stats/region-count
 * - GET /api/stats/shape-distribution
 */
app.use('/api/stats', statsRouter);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

if (distExists) {
  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

export default app;