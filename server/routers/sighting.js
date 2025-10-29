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
    await db.connect('ufo');
    await db.setCollection('sightings');

    // Optional query params for { year, shape, country }
    const { year, shape, country } = req.query;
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

    if (year) {
      query.date = { $regex: new RegExp(`\\b${year}\\b`) };
    }

    const data = await db.getAllSightings(query);

    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch sightings' });
  }
});

export default router;