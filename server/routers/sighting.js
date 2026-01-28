/**
 * @file Express router handling the `/api/sightings` endpoint.
 * Connects to the MongoDB database, applies query filters for year, shape,
 * and country, and returns matching UFO sighting reports as JSON.
 * Swagger documentation is done with the help of AI and Swagger Documentation.
 * https://dev.to/kabartolo/how-to-document-an-express-api-with-swagger-ui-and-jsdoc-50do
 *
 * @module routers/sighting
 */
import express from 'express';
import { db } from '../db/db.js';
import { buildSightingsQuery } from '../utils/buildSightingsQuery.js';
import { setCacheHeaders, CACHE_DURATION } from '../utils/cacheControl.js';
const router = express.Router();



/**
 * @swagger
 * /api/sightings:
 *   get:
 *     summary: Get UFO sightings with optional filters
 *     description: Fetch all UFO sighting records matching optional filters
 *       for year, shape, and country
 *     tags:
 *       - Sightings
 *     parameters:
 *       - in: query
 *         name: year
 *         schema:
 *           type: string
 *         description: Year filter, e.g. 2015
 *         example: "2015"
 *       - in: query
 *         name: shape
 *         schema:
 *           type: string
 *         description: UFO shape filter, e.g. triangle
 *         example: "triangle"
 *       - in: query
 *         name: country
 *         schema:
 *           type: string
 *         description: Country filter, e.g. us
 *         example: "us"
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 50
 *         description: Number of results per page
 *     responses:
 *       200:
 *         description: Successfully retrieved sightings
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *                     total:
 *                       type: integer
 *                     pages:
 *                       type: integer
 *       500:
 *         description: Server errorzxcv
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
router.get('/', async (req, res) => {
  try{
    // Set short chache headers (data can change frequently)
    setCacheHeaders(res, CACHE_DURATION.SHORT);
    // Optional query params for { year, shape, country }
    const query = buildSightingsQuery(req.query);
    const { page = 1, limit = 50 } = req.query;
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      db.getSightingsPaginated(query, skip, parseInt(limit)),
      db.getSightingsCount(query)
    ]);

    res.status(200).json({
      data,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch sightings' });
  }
});

/**
 * @swagger
 * /api/sightings/geojson:
 *   get:
 *     summary: Get UFO sightings as GeoJSON
 *     description: Fetch UFO sighting records with geographic coordinates
 *       in GeoJSON format for map visualization
 *     tags:
 *       - Sightings
 *     parameters:
 *       - in: query
 *         name: year
 *         schema:
 *           type: string
 *         description: Year filter, e.g. 2015
 *         example: "2015"
 *       - in: query
 *         name: shape
 *         schema:
 *           type: string
 *         description: UFO shape filter, e.g. triangle
 *         example: "triangle"
 *       - in: query
 *         name: country
 *         schema:
 *           type: string
 *         description: Country filter, e.g. us
 *         example: "us"
 *       - in: query
 *         name: state
 *         schema:
 *           type: string
 *         description: State filter, e.g. ca
 *         example: "ca"
 *       - in: query
 *         name: yearStart
 *         schema:
 *           type: string
 *         description: Start year for range filter
 *         example: "2000"
 *       - in: query
 *         name: yearEnd
 *         schema:
 *           type: string
 *         description: End year for range filter
 *         example: "2020"
 *       - in: query
 *         name: minimal
 *         schema:
 *           type: string
 *           enum: ["true", "false"]
 *         description: If "true", returns only coordinates and id 
 *                     which reduces payload size significantly
 *         example: "false"
 *     responses:
 *       200:
 *         description: Successfully retrieved sightings as GeoJSON
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 type:
 *                   type: string
 *                   example: "FeatureCollection"
 *                 features:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       type:
 *                         type: string
 *                         example: "Feature"
 *                       geometry:
 *                         type: object
 *                         properties:
 *                           type:
 *                             type: string
 *                             example: "Point"
 *                           coordinates:
 *                             type: array
 *                             items:
 *                               type: number
 *                             example: [-98.0, 40.0]
 *                       properties:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                           date:
 *                             type: string
 *                           city:
 *                             type: string
 *                           state:
 *                             type: string
 *                           country:
 *                             type: string
 *                           shape:
 *                             type: string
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
router.get('/geojson', async (req, res) => {
  try {
    setCacheHeaders(res, CACHE_DURATION.MEDIUM);
    const query = buildSightingsQuery(req.query);
    const sightings = await db.getSightingsForGeoJSON(query);
    
    // Check if minimal data is requested (for static maps that don't need all properties)
    const minimal = req.query.minimal === 'true';
    
    // Reduce coordinate precision to 6 decimal places (~10cm accuracy, saves significant space)
    const roundCoordinate = (coord) => parseFloat(coord.toFixed(6));

    const geoJSON = {
      type: 'FeatureCollection',
      features: sightings.map(sighting => {
        const coords = sighting.location?.coordinates || [0, 0];
        return {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [roundCoordinate(coords[0]), roundCoordinate(coords[1])]
          },
          properties: minimal ? {
            id: sighting._id
          } : {
            id: sighting._id,
            date: sighting.date, 
            city: sighting.city,
            state: sighting.state,
            country: sighting.country,
            shape: sighting.shape,
            durationSeconds: sighting.durationSeconds,
            durationHoursOrMin: sighting.durationHoursOrMin,
            comments: sighting.comments,
            datePosted: sighting.datePosted
          }
        };
      }).filter(feature => 
        feature.geometry.coordinates[0] !== 0 && 
        feature.geometry.coordinates[1] !== 0
      )
    };
    res.status(200).json(geoJSON);
  } catch (error) {
    console.error('Error fetching GeoJSON:', error);
    res.status(500).json({ error: 'Failed to fetch GeoJSON data' });
  }
});

/**
 * @swagger
 * /api/sightings/filter-options:
 *   get:
 *     summary: Get available filter options
 *     description: Retrieve distinct values for shapes, countries, and states
 *       to populate filter dropdowns in the UI
 *     tags:
 *       - Sightings
 *     responses:
 *       200:
 *         description: Successfully retrieved filter options
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 shapes:
 *                   type: array
 *                   items:
 *                     type: string
 *                   description: Sorted list of distinct UFO shapes
 *                   example: ["circle", "disk", "light", "triangle"]
 *                 countries:
 *                   type: array
 *                   items:
 *                     type: string
 *                   description: Sorted list of distinct country codes
 *                   example: ["ca", "gb", "us"]
 *                 states:
 *                   type: array
 *                   items:
 *                     type: string
 *                   description: Sorted list of distinct state codes
 *                   example: ["ca", "ny", "tx"]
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
router.get('/filter-options', async (req, res) => {
  try {
    // These barely change, so cache for a long time
    setCacheHeaders(res, CACHE_DURATION.VERY_LONG);
    const [shapes, countries, states] = await Promise.all([
      db.getDistinctValues('shape'),
      db.getDistinctValues('country'),
      db.getDistinctValues('state')
    ]);
    res.status(200).json({
      shapes: shapes.filter(s => s).sort(),
      countries: countries.filter(c => c).sort(),
      states: states.filter(s => s).sort()
    });
  } catch (error) {
    console.error('Error fetching filter options:', error);
    res.status(500).json({ error: 'Failed to fetch filter options' });
  }
});






export default router;