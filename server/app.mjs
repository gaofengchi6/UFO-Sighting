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
import compression from 'compression';
import sightingRouter from './routers/sighting.js';
import statsRouter from './routers/stats.js';

const app = express();

// Enable gzip compression for all responses
app.use(compression());

const clientDistPath = path.join('..', 'client', 'dist');
app.use(express.static(clientDistPath));

// Swagger
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'UFO Sightings API',
    version: '1.0.0',
  },
};

const options = {
  swaggerDefinition,
  // Paths to files containing OpenAPI definitions
  apis: ['./routers/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);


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


export default app;