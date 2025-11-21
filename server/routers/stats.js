/**
 * @file Express router for statistics endpoints under `/api/stats`.
 * Provides endpoints for analytics and statistics data.
 * Swagger documentation is done with the help of AI and Swagger Documentation.
 * https://dev.to/kabartolo/how-to-document-an-express-api-with-swagger-ui-and-jsdoc-50do
 *
 * @module routers/stats
 */
import express from 'express';
import { db } from '../db/db.js';
import { buildSightingsQuery } from '../utils/buildSightingsQuery.js';
import { setCacheHeaders, CACHE_DURATION } from '../utils/cacheControl.js';
const router = express.Router();

/**
 * @swagger
 * /api/stats/region-count:
 *   get:
 *     summary: Get sightings count by region
 *     description: Returns total sightings per country or state, optionally filtered
 *       by year range, shape, or region
 *     tags:
 *       - Statistics
 *     parameters:
 *       - in: query
 *         name: groupBy
 *         schema:
 *           type: string
 *           enum: [country, state]
 *           default: country
 *         description: Group by country or state
 *         example: "country"
 *       - in: query
 *         name: year
 *         schema:
 *           type: string
 *         description: Single year filter
 *         example: "2015"
 *       - in: query
 *         name: yearStart
 *         schema:
 *           type: string
 *         description: Inclusive start year for range filter
 *         example: "2000"
 *       - in: query
 *         name: yearEnd
 *         schema:
 *           type: string
 *         description: Inclusive end year for range filter
 *         example: "2020"
 *       - in: query
 *         name: shape
 *         schema:
 *           type: string
 *         description: Filter by UFO shape
 *         example: "triangle"
 *       - in: query
 *         name: country
 *         schema:
 *           type: string
 *         description: Filter by country code
 *         example: "us"
 *       - in: query
 *         name: state
 *         schema:
 *           type: string
 *         description: Filter by state
 *         example: "ca"
 *     responses:
 *       200:
 *         description: Successfully retrieved region statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: Region name (country or state code)
 *                     example: "us"
 *                   count:
 *                     type: integer
 *                     description: Number of sightings in this region
 *                     example: 1234
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
router.get('/region-count', async (req, res) => {
  try {
    setCacheHeaders(res, CACHE_DURATION.LONG);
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
 * @swagger
 * /api/stats/shape-distribution:
 *   get:
 *     summary: Get sightings distribution by shape
 *     description: Returns a breakdown of sightings by UFO shape, optionally filtered
 *       by year, country, or state. Limited to top 20 shapes by count.
 *     tags:
 *       - Statistics
 *     parameters:
 *       - in: query
 *         name: year
 *         schema:
 *           type: string
 *         description: Single year filter
 *         example: "2015"
 *       - in: query
 *         name: yearStart
 *         schema:
 *           type: string
 *         description: Inclusive start year for range filter
 *         example: "2000"
 *       - in: query
 *         name: yearEnd
 *         schema:
 *           type: string
 *         description: Inclusive end year for range filter
 *         example: "2020"
 *       - in: query
 *         name: country
 *         schema:
 *           type: string
 *         description: Filter by country code
 *         example: "us"
 *       - in: query
 *         name: state
 *         schema:
 *           type: string
 *         description: Filter by state
 *         example: "ca"
 *     responses:
 *       200:
 *         description: Successfully retrieved shape distribution statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: UFO shape name
 *                     example: "triangle"
 *                   count:
 *                     type: integer
 *                     description: Number of sightings with this shape
 *                     example: 456
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
router.get('/shape-distribution', async (req, res) => {
  try {
    setCacheHeaders(res, CACHE_DURATION.LONG);
    const query = buildSightingsQuery(req.query);
    const stats = await db.getShapeDistribution(query);
    res.status(200).json(stats);
  } catch (error) {
    console.error('Error fetching shape distribution:', error);
    res.status(500).json({ error: 'Failed to fetch shape distribution' });
  }
});

/**
 * @swagger
 * /api/stats/yearly-trends:
 *   get:
 *     summary: Get sightings count by year
 *     description: Returns sightings count per year, optionally filtered by shape,
 *       country, or state. Sorted by year in ascending order.
 *     tags:
 *       - Statistics
 *     parameters:
 *       - in: query
 *         name: shape
 *         schema:
 *           type: string
 *         description: Filter by UFO shape
 *         example: "triangle"
 *       - in: query
 *         name: country
 *         schema:
 *           type: string
 *         description: Filter by country code
 *         example: "us"
 *       - in: query
 *         name: state
 *         schema:
 *           type: string
 *         description: Filter by state
 *         example: "ca"
 *       - in: query
 *         name: yearStart
 *         schema:
 *           type: string
 *         description: Inclusive start year for range filter
 *         example: "2000"
 *       - in: query
 *         name: yearEnd
 *         schema:
 *           type: string
 *         description: Inclusive end year for range filter
 *         example: "2020"
 *     responses:
 *       200:
 *         description: Successfully retrieved yearly trend statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: Year as string
 *                     example: "2015"
 *                   count:
 *                     type: integer
 *                     description: Number of sightings in this year
 *                     example: 789
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
router.get('/yearly-trends', async (req, res) => {
  try {
    setCacheHeaders(res, CACHE_DURATION.LONG);
    const query = buildSightingsQuery(req.query);
    const trends = await db.getYearlyTrends(query);
    res.status(200).json(trends);
  } catch (error) {
    console.error('Error fetching yearly trends:', error);
    res.status(500).json({ error: 'Failed to fetch yearly trends' });
  }
});

/**
 * @swagger
 * /api/stats/summary:
 *   get:
 *     summary: Get summary statistics
 *     description: Returns overall statistics summary including total sightings,
 *       top shape, peak year, and top countries
 *     tags:
 *       - Statistics
 *     parameters:
 *       - in: query
 *         name: year
 *         schema:
 *           type: string
 *         description: Single year filter
 *         example: "2015"
 *       - in: query
 *         name: yearStart
 *         schema:
 *           type: string
 *         description: Inclusive start year for range filter
 *         example: "2000"
 *       - in: query
 *         name: yearEnd
 *         schema:
 *           type: string
 *         description: Inclusive end year for range filter
 *         example: "2020"
 *       - in: query
 *         name: shape
 *         schema:
 *           type: string
 *         description: Filter by UFO shape
 *         example: "triangle"
 *       - in: query
 *         name: country
 *         schema:
 *           type: string
 *         description: Filter by country code
 *         example: "us"
 *       - in: query
 *         name: state
 *         schema:
 *           type: string
 *         description: Filter by state
 *         example: "ca"
 *     responses:
 *       200:
 *         description: Successfully retrieved summary statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalSightings:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       count:
 *                         type: integer
 *                         description: Total number of sightings
 *                   example: [{"count": 80332}]
 *                 topShape:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         description: Top UFO shape name
 *                       count:
 *                         type: integer
 *                         description: Number of sightings with this shape
 *                   example: [{"_id": "light", "count": 15672}]
 *                 peakYear:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         description: Year with most sightings
 *                       count:
 *                         type: integer
 *                         description: Number of sightings in this year
 *                   example: [{"_id": "2014", "count": 5647}]
 *                 byCountry:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         description: Country code
 *                       count:
 *                         type: integer
 *                         description: Number of sightings in this country
 *                   description: Top 10 countries by sighting count
 *                   example: [{"_id": "us", "count": 65171}]
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
router.get('/summary', async (req, res) => {
  try {
    setCacheHeaders(res, CACHE_DURATION.SHORT);
    const query = buildSightingsQuery(req.query);
    const summary = await db.getSummaryStats(query);
    res.status(200).json(summary);
  } catch (error) {
    console.error('Error fetching summary stats:', error);
    res.status(500).json({ error: 'Failed to fetch summary statistics' });
  }
});

export default router;