/**
 * @file Express router for statistics endpoints under `/api/stats`.
 * Phase 1: stub implementations that return HTTP 501 Not Implemented.
 *
 * @module routers/stats
 */
import express from 'express';
import { db } from '../db/db.js';
import { buildSightingsQuery } from '../utils/buildSightingsQuery.js';
const router = express.Router();

/**
 * GET /api/stats/region-count
 *
 * Returns total sightings per country or state for an optional year range.
 * Phase 1 returns a stub response with HTTP 501 to indicate not implemented.
 *
 * @name GetRegionCount
 * @route {GET} /api/stats/region-count
 * @queryparam {string} [yearStart] - Inclusive start year.
 * @queryparam {string} [yearEnd] - Inclusive end year.
 */
router.get('/region-count', async (req, res) => {
  try {
    const query = buildSightingsQuery(req.query);
    const groupBy = req.query.groupBy || 'country';
    const stats = await db.getRegionStats(query, groupBy);
    res.status(200).json(stats);
  } catch (error) {
    console.error('Error fetching region stats:', error);
    res.status(500).json({ error: 'Failed to fetch region statistics' });
  }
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
 */
router.get('/shape-distribution', async (req, res) => {
  try {
    const query = buildSightingsQuery(req.query);
    const stats = await db.getShapeDistribution(query);
    res.status(200).json(stats);
  } catch (error) {
    console.error('Error fetching shape distribution:', error);
    res.status(500).json({ error: 'Failed to fetch shape distribution' });
  }
});

/**
 * GET /api/stats/yearly-trends
 * 
 * Returns sightings count per year
 * @name GetYearlyTrends
 * @route {GET} /api/stats/yearly-trends
 * @returns Yearly trends data.
 */
router.get('/yearly-trends', async (req, res) => {
  try {
    const query = buildSightingsQuery(req.query);
    const trends = await db.getYearlyTrends(query);
    res.status(200).json(trends);
  } catch (error) {
    console.error('Error fetching yearly trends:', error);
    res.status(500).json({ error: 'Failed to fetch yearly trends' });
  }
});

/**
 * GET /api/stats/summary
 * Returns overall statistics summary
 */
router.get('/summary', async (req, res) => {
  try {
    const query = buildSightingsQuery(req.query);
    const summary = await db.getSummaryStats(query);
    res.status(200).json(summary);
  } catch (error) {
    console.error('Error fetching summary stats:', error);
    res.status(500).json({ error: 'Failed to fetch summary statistics' });
  }
});

export default router;