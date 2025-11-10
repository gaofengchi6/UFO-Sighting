/**
 * @file Data seeding script that imports UFO sighting records from a CSV file
 * into the MongoDB collection defined in the environment configuration.
 *
 * Usage: Run directly with Node to populate your database.
 *
 * @module utils/importUFOData
 */
import {db} from '../db/db.js';
import fs from 'fs';
import process from 'process';
import csv from 'csv-parser';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
process.loadEnvFile();

/**
 * Imports the complete UFO dataset from a CSV file into MongoDB.
 * Reads `DB_NAME` from the environment and inserts parsed records into the `sightings` collection.
 *
 * @async
 * @function importUFOData
 * @returns {Promise<void>} Resolves once import completes and DB connection is closed.
 */
async function importUFOData() {
  const dbName = process.env.DB_NAME;
  const collectionName = 'sightings';
  const filePath = path.join(__dirname, '../db/data', 'complete.csv');
  
  await db.connect(dbName);
  await db.setCollection(collectionName);

  const results = [];
  
  fs.createReadStream(filePath).
    pipe(csv()).
    on('data', row => {
      const lat = parseFloat(row.latitude);
      const lon = parseFloat(row.longitude);

      if (!isNaN(lat) && !isNaN(lon) && lat !== 0 && lon !== 0) {
        results.push({
          date: row.datetime,
          city: row.city,
          state: row.state,
          country: row.country,
          shape: row.shape,
          durationSeconds: row.duration_seconds,
          durationHM: row.duration_hours_or_min,
          comments: row.comments,
          datePosted: row.datePosted,
          // GeoJSON format for location
          location: {
            type: 'Point',
            coordinates: [lon, lat]
          }
        });
      }
    }).
    on('end', async () => {
      try {
        await db.collection.insertMany(results);
        // eslint-disable-next-line no-console
        console.log('UFO data imported successfully.');
      } catch (error) {
        console.error('Error inserting data into the database:', error);
      } finally {
        await db.close();
      }
    });
}


importUFOData();