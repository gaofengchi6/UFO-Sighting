/* eslint-disable no-dupe-keys */
import { MongoClient, ServerApiVersion } from 'mongodb';
import process from 'node:process';
if (process.env.NODE_ENV !== 'test') {
  process.loadEnvFile('../.env');
}

const dbUrl = process.env.ATLAS_URI;

let instance = null;

class DB {
  constructor() {
    if (!instance) {
      instance = this;
      this.mongoClient = null;
      this.db = null;
      this.collection = null;
      this.isTestMode = process.env.NODE_ENV === 'test';
    }
    return instance;
  }

  // Only connect to database if not already connected and not in test mode
  async connect(dbName) {
    if (instance.db || this.isTestMode) {
      return;
    }
    if (!dbUrl && !this.isTestMode) {
      throw new Error('Database URL not found. Check your .env file and ATLAS_URI variable.');
    }
    this.mongoClient = new MongoClient(dbUrl, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: false,
        deprecationErrors: true,
      }
    });
    await instance.mongoClient.connect();
    instance.db = await instance.mongoClient.db(dbName);
    // Send a ping to confirm a successful connection
    await instance.mongoClient.db(dbName).command({ ping: 1 });
    // eslint-disable-next-line no-console
    console.log('Successfully connected to MongoDB database ' + dbName);
  }

  // Mock database methods for testing
  setMockDatabase(mockDb) {
    if (this.isTestMode) {
      this.mockDb = mockDb;
    }
  }

  //set the collection desired
  async setCollection(collectionName) {
    if (this.isTestMode && this.mockDb) {
      instance.collection = this.mockDb.collection(collectionName);
    } else if (instance.db) {
      instance.collection = await instance.db.collection(collectionName);
    } else {
      throw new Error('Database not connected');
    }
  }
  //close the connection when gracefully shutting down
  async close() {
    if (this.isTestMode) {
      this.db = null;
      this.collection = null;
      this.mockDb = null;
      return;
    }
    
    if (instance.mongoClient) {
      await instance.mongoClient.close();
    }
    this.db = null;
    this.collection = null;
  }

  // Helper method to get the current collection
  _getCollection() {
    if (this.isTestMode && this.mockDb && this.collection) {
      return this.collection;
    }
    if (!this.collection) {
      throw new Error('Collection not set.');
    }
    return this.collection;
  }
  async getAllSightings(filter = {}) {
    const collection = this._getCollection();
    if (typeof filter !== 'object' || Array.isArray(filter)) {
      throw new Error('Filter must be an object.');
    }

    return await collection.find(filter).limit(100).toArray();
  }
  async getSightingsPaginated(query = {}, skip = 0, limit = 50) {
    const collection = this._getCollection();
    return collection.find(query).
      skip(skip).
      limit(limit).
      toArray();
  }
  async getSightingsCount(query = {}) {
    const collection = this._getCollection();
    return collection.countDocuments(query);
  }

  async getSightingsForGeoJSON(query = {}) {
    const collection = this._getCollection();
    
    // Only get sightings with valid coordinates
    const finalQuery = {
      ...query,
      // longitude
      'location.coordinates.0': { $exists: true, $ne: null }, 
      // latitude
      'location.coordinates.1': { $exists: true, $ne: null }  
    };

    return collection.find(finalQuery, {
      projection: {
        date: 1,
        city: 1,
        state: 1,
        country: 1,
        shape: 1,
        durationSeconds: 1,
        durationHM: 1,
        comments: 1,
        datePosted: 1,
        location: 1
      }
    }).toArray();
  }
  // Aggregation pipelines referenced from: https://www.mongodb.com/docs/manual/aggregation/,
  // https://www.w3schools.com/mongodb/mongodb_aggregations_intro.php
  async getRegionStats(query = {}, groupBy = 'country') {
    const collection = this._getCollection();

    const pipeline = [
      { $match: query },
      { $group: {
        _id: `$${groupBy}`,
        count: { $sum: 1 }
      }
      },
      { $sort: { count: -1 } },
      { $match: { _id: { $ne: null, $ne: '' } } }
    ];

    return collection.aggregate(pipeline).toArray();
  }
  async getShapeDistribution(query = {}) {
    const collection = this._getCollection();

    const pipeline = [
      { $match: query },
      { $group: {
        _id: '$shape',
        count: { $sum: 1 }
      }
      },
      { $sort: { count: -1 } },
      { $match: { _id: { $ne: null, $ne: '' } } },
      { $limit: 20 }
    ];

    return collection.aggregate(pipeline).toArray();
  }
  async getYearlyTrends(query = {}) {
    const collection = this._getCollection();

    const pipeline = [
      { $match: query },
      { $addFields: {
        // Extract year from date
        year: { 
          $substr: [
            '$date', 
            6,
            4 
          ]
        }
      }
      },
      { $match: { year: { $regex: /^\d{4}$/ } } },
      { $group: {
        _id: '$year',
        count: { $sum: 1 }
      }
      },
      { $sort: { _id: 1 } }
    ];

    return collection.aggregate(pipeline).toArray();
  }

  async getSummaryStats(query = {}) {
    const collection = this._getCollection();
    
    const pipeline = [
      { $match: query },
      { $facet: {
        totalSightings: [{ $count: 'count' }],
        topShape: [
          { $match: { shape: { $ne: null, $ne: '' } } },
          { $group: { _id: '$shape', count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 1 }
        ],
        peakYear: [
          { $addFields: {
            year: { 
              $substr: [
                '$date', 
                6,
                4
              ]
            }
          }
          },
          { $match: { year: { $regex: /^\d{4}$/ } } },
          { $group: { _id: '$year', count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 1 }
        ],
        byCountry: [
          { $match: { country: { $ne: null, $ne: '' } } },
          { $group: { _id: '$country', count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 10 }
        ],
        recentSightings: [
          { $sort: { datePosted: -1 } },
          { $limit: 5 },
          { $project: {
            date: 1,
            city: 1,
            state: 1,
            country: 1,
            shape: 1
          }
          }
        ]
      }
      }
    ];

    const result = await collection.aggregate(pipeline).toArray();
    return result[0];
  }
  // reference: https://stackoverflow.com/questions/16368638/mongodb-distinct-aggregation
  async getDistinctValues(field) {
    const collection = this._getCollection();
    return collection.distinct(field, { [field]: { $ne: null, $ne: '' } });
  }
}

export const db = new DB();