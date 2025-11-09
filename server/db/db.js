/* eslint-disable no-dupe-keys */
import { MongoClient, ServerApiVersion } from 'mongodb';
import process from 'node:process';
process.loadEnvFile();
const dbUrl = process.env.ATLAS_URI;

let instance = null;

class DB {
  constructor() {
    //instance is the singleton, defined in outer scope
    if (!instance) {
      instance = this;
      this.mongoClient = null;
      this.db = null;
      this.collection = null;
    }
    return instance;
  }
  //Only connect to database if not already connected
  async connect(dbName) {
    if (instance.db){
      return;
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
  //set the collection desired
  async setCollection(collectionName) {
    instance.collection = await instance.db.collection(collectionName);
  }
  //close the connection when gracefully shutting down
  async close() {
    await instance.mongoClient.close();
    this.db = null;
    this.collection = null;
  }
  //your additional queries here
  async getAllSightings(filter = {}) {
    if (!this.collection) {
      throw new Error('Collection not set.');
    }

    if (typeof filter !== 'object' || Array.isArray(filter)) {
      throw new Error('Filter must be an object.');
    }

    return await this.collection.find(filter).limit(100).toArray();
  }
  async getSightingsPaginated(query = {}, skip = 0, limit = 50) {
    if (!this.collection) {
      throw new Error('Collection not set.');
    }
    return this.collection.find(query).
      skip(skip).
      limit(limit).
      toArray();
  }
  async getSightingsCount(query = {}) {
    if (!this.collection) {
      throw new Error('Collection not set.');
    }
    return this.collection.countDocuments(query);
  }

  async getSightingsForGeoJSON(query = {}) {
    if (!this.collection) {
      throw new Error('Collection not set.');
    }
    
    // Only get sightings with valid coordinates
    const finalQuery = {
      ...query,
      // longitude
      'location.coordinates.0': { $exists: true, $ne: null }, 
      // latitude
      'location.coordinates.1': { $exists: true, $ne: null }  
    };

    return this.collection.find(finalQuery, {
      projection: {
        date: 1,
        city: 1,
        state: 1,
        country: 1,
        shape: 1,
        durationSeconds: 1,
        durationHoursOrMin: 1,
        comments: 1,
        datePosted: 1,
        location: 1
      }
    }).toArray();
  }
  // Aggregation pipelines referenced from: https://www.mongodb.com/docs/manual/aggregation/,
  // https://www.w3schools.com/mongodb/mongodb_aggregations_intro.php
  async getRegionStats(query = {}, groupBy = 'country') {
    if (!this.collection) {
      throw new Error('Collection not set.');
    }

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

    return this.collection.aggregate(pipeline).toArray();
  }
  async getShapeDistribution(query = {}) {
    if (!this.collection) {
      throw new Error('Collection not set.');
    }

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

    return this.collection.aggregate(pipeline).toArray();
  }
  async getYearlyTrends(query = {}) {
    if (!this.collection) {
      throw new Error('Collection not set.');
    }

    const pipeline = [
      { $match: query },
      { $addFields: {
        // Extract year from date
        year: { 
          $substr: [
            '$date', 
            { $subtract: [{ $strLenBytes: '$date' }, 13] }, 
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

    return this.collection.aggregate(pipeline).toArray();
  }

  async getSummaryStats(query = {}) {
    if (!this.collection) {
      throw new Error('Collection not set.');
    }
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
                { $subtract: [{ $strLenBytes: '$date' }, 13] }, 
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

    const result = await this.collection.aggregate(pipeline).toArray();
    return result[0];
  }
  // reference: https://stackoverflow.com/questions/16368638/mongodb-distinct-aggregation
  async getDistinctValues(field) {
    if (!this.collection) {
      throw new Error('Collection not set.');
    }
    return this.collection.distinct(field, { [field]: { $ne: null, $ne: '' } });
  }


}

export const db = new DB();
