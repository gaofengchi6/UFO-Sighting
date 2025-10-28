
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
        strict: true,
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
}

export const db = new DB();
