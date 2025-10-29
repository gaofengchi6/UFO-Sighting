// Define for lint
/* global describe, it, before, after */
import request from 'supertest';
import sinon from 'sinon';
import router from '../routers/sighting.js';
import { expect } from 'chai';
import app from '../app.mjs';
import { db } from '../db/db.js';

describe('GET /api/sightings', () => {
  let stubConnect; let stubSetCollection; let stubGetAll;

  before(() => {
    app.use('/api/sightings', router);

    stubConnect = sinon.stub(db, 'connect').resolves();
    stubSetCollection = sinon.stub(db, 'setCollection').resolves();
    stubGetAll = sinon.stub(db, 'getAllSightings');
    stubGetAll.resolves([{ _id: 'x', date: '2015-01-01', country: 'us', shape: 'triangle' }]);
  });

  after(() => {
    stubConnect.restore();
    stubSetCollection.restore();
    stubGetAll.restore();
  });

  it('should respond 200 and array', async () => {
    const res = await request(app).get('/api/sightings');
    expect(res.status).to.equal(200);
  });
  it('should respond a json array', async () => {
    const res = await request(app).get('/api/sightings');
    expect(res.body).to.be.an('array');
  });
});
