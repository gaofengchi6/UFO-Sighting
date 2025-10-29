/**
 * @file Express router for statistics endpoints under `/api/stats`.
 * Phase 1: stub implementations that return HTTP 501 Not Implemented.
 *
 * @module routers/stats
 */
import express from 'express';
const router = express.Router();

/**
 * GET /api/stats/region-count
 *
 * Returns total sightings per country or state for an optional year range.
 * Phase 1 returns a stub response with HTTP 501 to indicate not implemented.
 *
 * @name GetRegionCount
 * @route {GET} /api/stats/region-count
 * @queryparam {string} [year_start] - Inclusive start year.
 * @queryparam {string} [year_end] - Inclusive end year.
 * @returns {{ error: string }} 501
 */
router.get('/region-count', async (req, res) => {
  // Has optional query params: year_start and year_end

  res.status(501).json({ error: 'Not Implemented' });
});

/**
 * GET /api/stats/shape-distribution
 *
 * Returns a breakdown of sightings by UFO shape, optionally filtered by country.
 * Phase 1 returns a stub response with HTTP 501 to indicate not implemented.
 *
 * @name GetShapeDistribution
 * @route {GET} /api/stats/shape-distribution
 * @queryparam {string} [country] - Two-letter country code.
 * @returns {{ error: string, }} 501
 */
router.get('/shape-distribution', async (req, res) => {
  // Has optional query params: country
  res.status(501).json({ error: 'Not Implemented' });
});

export default router;