import express from 'express';
import { db } from '../db/db.js';
const router = express.Router();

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
      const yearNum = parseInt(year);
      if (!isNaN(yearNum)) {
        query.date = {
          // From the start of the year to the start of the next year
          $gte: new Date(`${yearNum}/01/01`),
          $lt: new Date(`${yearNum}/12/31`)
        };
      }
    }

    const data = await db.getAllSightings(query);

    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch sightings' });
  }
});

export default router;