import express from 'express';
import { db } from '../db/db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try{
    await db.connect('ufo');
    await db.setCollection('sightings');
    const data = await db.getAllSightings();
    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch sightings' });
  }
});

export default router;