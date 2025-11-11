/**
 * @file Express router for statistics endpoints under `/api/stats`.
 * Provides endpoints for analytics and statistics data.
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
 * Returns total sightings per country or state, optionally filtered by year range,
 * shape, or region.
 * Response format: Array of objects with `_id` (region name) and `count` (number of sightings).
 *
 * @name GetRegionCount
 * @route {GET} /api/stats/region-count
 * @queryparam {string} [yearStart] - Inclusive start year.
 * @queryparam {string} [yearEnd] - Inclusive end year.
 * @queryparam {string} [year] - Single year filter.
 * @queryparam {string} [shape] - Filter by UFO shape.
 * @queryparam {string} [country] - Filter by country code.
 * @queryparam {string} [state] - Filter by state.
 * @queryparam {string} [groupBy] - Group by 'country' or 'state'. Defaults to 'country'.
 * @returns {Array<{_id: string, count: number}>} Array of region statistics.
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
 * Returns a breakdown of sightings by UFO shape, optionally filtered by year, country, or state.
 * Response format: Array of objects with `_id` (shape name) and `count` (number of sightings).
 * Limited to top 20 shapes by count.
 *
 * @name GetShapeDistribution
 * @route {GET} /api/stats/shape-distribution
 * @queryparam {string} [year] - Single year filter.
 * @queryparam {string} [yearStart] - Inclusive start year.
 * @queryparam {string} [yearEnd] - Inclusive end year.
 * @queryparam {string} [country] - Filter by country code.
 * @queryparam {string} [state] - Filter by state.
 * @returns {Array<{_id: string, count: number}>} Array of shape distribution statistics.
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
 * Returns sightings count per year, optionally filtered by shape, country, or state.
 * Response format: Array of objects with `_id` (year as string) and `count` (number of sightings).
 * Sorted by year in ascending order.
 *
 * @name GetYearlyTrends
 * @route {GET} /api/stats/yearly-trends
 * @queryparam {string} [shape] - Filter by UFO shape.
 * @queryparam {string} [country] - Filter by country code.
 * @queryparam {string} [state] - Filter by state.
 * @returns {Array<{_id: string, count: number}>} Array of yearly trend statistics.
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
 *
 * Returns overall statistics summary including total sightings, top shape, peak year,
 * and top countries.
 * Response format: Object with nested arrays containing statistics.
 *
 * @name GetSummaryStats
 * @route {GET} /api/stats/summary
 * @queryparam {string} [year] - Single year filter.
 * @queryparam {string} [yearStart] - Inclusive start year.
 * @queryparam {string} [yearEnd] - Inclusive end year.
 * @queryparam {string} [shape] - Filter by UFO shape.
 * @queryparam {string} [country] - Filter by country code.
 * @queryparam {string} [state] - Filter by state.
 * @returns {Object} Summary statistics object with:
 *   - totalSightings: Array with one object containing `count`
 *   - topShape: Array with one object containing `_id` (shape) and `count`
 *   - peakYear: Array with one object containing `_id` (year) and `count`
 *   - byCountry: Array of top 10 countries with `_id` (country) and `count`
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