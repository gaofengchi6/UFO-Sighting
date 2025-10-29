import express from 'express';
import request from 'supertest';
import sinon from 'sinon';
import { expect } from 'chai';

import router from '../routers/sighting.js';
import { db } from '../db/db.js';

describe('GET /api/sightings', () => {
  let app;
  let stubConnect; let stubSetCollection; let stubGetAllSightings;

  before(() => {
    // Stub all DB functions used by the route
    stubConnect = sinon.stub(db, 'connect').resolves();
    stubSetCollection = sinon.stub(db, 'setCollection').resolves();
    stubGetAll = sinon.stub(db, 'getAllSightings');

    // Fake data for all tests
    stubGetAll.resolves([
      {
        _id: '1',
        date: '10/10/1949 20:30',
        city: 'san marcos',
        country: 'us',
        shape: 'cylinder',
        comments: 'test comment',
      },
    ]);

    // Set up a small Express app for testing the router
    app = express();
    app.use('/api/sightings', router);
  });

  after(() => {
    // Restore stubs after all tests
    stubConnect.restore();
    stubSetCollection.restore();
    stubGetAll.restore();
  });

  
});