import express from 'express';
import request from 'supertest';
import sinon from 'sinon';
import { expect } from 'chai';

import router from '../routers/sighting.js';
import { db } from '../db/db.js';


describe('GET /api/sightings', () => {
  let app;
  let stubGetAllSightings;
  beforeEach(() => {
    sinon.stub(db, 'connect').resolves();
    sinon.stub(db, 'setCollection').resolves();
    stubGetAllSightings = sinon.stub(db, 'getAllSightings').resolves([
      {
        _id: '1',
        date: '10/10/1949 20:30',
        city: 'san marcos',
        country: 'us',
        shape: 'cylinder',
        comments: 'test comment',
      },
    ]);

    app = express();
    app.use('/api/sightings', router);
  });

  afterEach(() => {
    sinon.restore();
  });

  it('responds with JSON array', async () => {
    const res = await request(app).get('/api/sightings');
    expect(res.status).to.equal(200);
    expect(res.type).to.equal('application/json');
    expect(res.body).to.be.an('array');
    expect(res.body[0]).to.have.property('shape', 'cylinder');
  });

  it('calls db.getAllSightings with empty query if no params', async () => {
    await request(app).get('/api/sightings');
    sinon.assert.calledWithMatch(stubGetAllSightings, {});
  });

  it('handles DB error gracefully', async () => {
    stubGetAllSightings.rejects(new Error('DB error'));
    const res = await request(app).get('/api/sightings');
    expect(res.status).to.equal(500);
    expect(res.body).to.have.property('error', 'Failed to fetch sightings');
  });

  /*TODOs: 
  * add test for if query, returns proper status code
  * add test for if query param is bad, returns proper status code
  */
});
