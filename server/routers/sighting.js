/**
 * @file Express router handling the `/api/sightings` endpoint.
 * Connects to the MongoDB database, applies query filters for year, shape,
 * and country, and returns matching UFO sighting reports as JSON.
 *
 * @module routers/sighting
 */
import express from 'express';
import { db } from '../db/db.js';

const router = express.Router();

/**
 * GET /api/sightings
 *
 * Fetch all UFO sighting records matching optional filters:
 * - `year`: filters by year substring in the `date` field
 * - `shape`: case-insensitive shape match
 * - `country`: case-insensitive country code match
 *
 * @name GetSightings
 * @route {GET} /api/sightings
 * @queryparam {string} [year] - Year filter, e.g. `?year=2015`
 * @queryparam {string} [shape] - UFO shape filter, e.g. `?shape=triangle`
 * @queryparam {string} [country] - Country filter, e.g. `?country=us`
 * @returns {Sighting[]} 200 - Array of UFO sightings
 * @returns {{ error: string }} 500 - Error message if query fails
 */
router.get('/', async (req, res) => {
  try{
    // Optional query params for { year, shape, country }
    const { year, 
      shape, 
      country, 
      state, 
      page = 1, 
      limit = 50, 
      yearStart, 
      yearEnd 
    } = req.query;
    const query = {};

    // Case-insensitive filtering
    // Code from: 
    // https://stackoverflow.com/questions/7101703/how-do-i-make-case-insensitive-queries-on-mongodb
    if (shape) {
      query.shape = { $regex: new RegExp(`^${shape}$`, 'i') };
    }

    if (country) {
      query.country = { $regex: new RegExp(`^${country}$`, 'i') };
    }

    if (state) {
      query.state = { $regex: new RegExp(state, 'i') };
    }

    if (yearStart || yearEnd) {
      query.date = {};
      if (yearStart) {
        query.date.$regex = new RegExp(`${yearStart}`);
      }
      if (yearEnd) {
        if (!query.date.$regex) {
          query.date.$regex = new RegExp(`${yearEnd}`);
        } else {
          query.date.$regex = new RegExp(`(${yearStart}|${yearEnd})`);
        }
      }
    } else if (year) {
      // Single year filter
      query.date = { $regex: new RegExp(`${year}`) };
    }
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

router.get('/geojson', async (req, res) => {
  try {
    const { year, shape, country, state, yearStart, yearEnd } = req.query;
    const query = {};

    if (shape) query.shape = { $regex: new RegExp(shape, 'i') };
    if (country) query.country = { $regex: new RegExp(`^${country}$`, 'i')};
    if (state) query.state = { $regex: new RegExp(state, 'i') };

    // Year filtering
    if (yearStart || yearEnd) {
      query.date = {};
      if (yearStart) query.date.$regex = new RegExp(`${yearStart}`);
      if (yearEnd) {
        if (!query.date.$regex) {
          query.date.$regex = new RegExp(`${yearEnd}`);
        } else {
          query.date.$regex = new RegExp(`(${yearStart}|${yearEnd})`);
        }
      }
    } else if (year) {
      query.date = { $regex: new RegExp(`${year}`) };
    }

    const sightings = await db.getSightingsForGeoJSON(query);

    const geoJSON = {
      type: 'FeatureCollection',
      features: sightings.map(sighting => ({
        type: 'Feature',
        geometry: sighting.location || {
          type: 'Point',
          coordinates: [0, 0]
        },
        properties: {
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
      })).filter(feature => 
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
router.get('/filter-options', async (req, res) => {
  try {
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