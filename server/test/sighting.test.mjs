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
    stubGetAllSightings = sinon.stub(db, 'getAllSightings');

    app = express();
    app.use('/api/sightings', router);

    stubGetAllSightings.resolves([
      {
        _id: '1',
        date: '10/10/1949 20:30',
        city: 'san marcos',
        country: 'us',
        shape: 'cylinder',
        comments: 'test comment',
      },
    ]);

  });

  after(() => {
    // Restore stubs after all tests
    stubConnect.restore();
    stubSetCollection.restore();
    stubGetAllSightings.restore();
  });

  it('should respond with a JSON array', async () => {
    const response = await request(app).get('/api/sightings');
    expect(response.statusCode).to.equal(200);
    expect(response.type).to.equal('application/json');
    expect(response.body).to.be.an('array');
    expect(response.body[0]).to.have.property('shape', 'cylinder');
  });

  it('should call db.getAllSightings with empty filter when no query params', async () => {
    await request(app).get('/api/sightings');
    sinon.assert.calledWithMatch(stubGetAllSightings, {});
  });

  it('should handle db.getAllSightings throwing an error', async () => {
    stubGetAllSightings.rejects(new Error('DB error'));
    const response = await request(app).get('/api/sightings');
    expect(response.statusCode).to.equal(500);
    expect(response.body).to.have.property('error', 'Failed to fetch sightings');
  });
});

describe('GET /api/sightings with optional queries', () => {
  let app;
  let stubConnect; let stubSetCollection; let stubGetAllSightings;
  before(() => {
    app = express();
    app.use('/api/sightings', router);

    stubConnect = sinon.stub(db, 'connect').resolves();
    stubSetCollection = sinon.stub(db, 'setCollection').resolves();
    stubGetAllSightings = sinon.stub(db, 'getAllSightings').resolves([]);
  });

  after(() => {
    stubConnect.restore();
    stubSetCollection.restore();
    stubGetAllSightings.restore();
  });

  it('no params -> returns defaults', async () => {
    const res = await request(app).get('/api/sightings');
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
  });

  it('shape + country via .query()', async () => {
    const res = await request(app).
      get('/api/sightings').
      query({ shape: 'triangle', country: 'us' });
    expect(res.status).to.equal(200);
  });

  it('year in URL string', async () => {
    const res = await request(app).get('/api/sightings?year=2015');
    expect(res.status).to.equal(200);
  });
});