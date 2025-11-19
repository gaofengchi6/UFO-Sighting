/* eslint-env mocha */

import * as chai from 'chai';
import sinon from 'sinon';
import request from 'supertest';
import express from 'express';
process.env.NODE_ENV = 'test';
import sightingRouter from '../routers/sighting.js';
import { db } from '../db/db.js';
const { expect } = chai;

describe('Sighting Router (Sinon Stub Version)', () => {
  let app;
  let stubPaginated;
  let stubCount;
  let stubGeoJSON;
  let stubDistinct;

  before(() => {
    process.env.NODE_ENV = 'test';
    app = express();
    app.use('/api/sightings', sightingRouter);
  });

  beforeEach(() => {
    stubPaginated = sinon.stub(db, 'getSightingsPaginated');
    stubCount = sinon.stub(db, 'getSightingsCount');
    stubGeoJSON = sinon.stub(db, 'getSightingsForGeoJSON');
    stubDistinct = sinon.stub(db, 'getDistinctValues');
  });

  afterEach(() => {
    sinon.restore();
  });

  it('returns paginated sightings', async () => {
    const fakeData = [{ id: 1 }, { id: 2 }];

    stubPaginated.resolves(fakeData);
    stubCount.resolves(2);

    const res = await request(app).get('/api/sightings?page=1&limit=2');

    expect(res.status).to.equal(200);
    expect(res.body.data).to.deep.equal(fakeData);
    expect(res.body.pagination.total).to.equal(2);

    sinon.assert.calledOnce(stubPaginated);
    sinon.assert.calledOnce(stubCount);

    sinon.assert.calledWithMatch(stubPaginated, sinon.match.object, 0, 2);
  });

  it('returns filter-options', async () => {
    stubDistinct.withArgs('shape').resolves(['triangle', 'disk']);
    stubDistinct.withArgs('country').resolves(['us', 'ca']);
    stubDistinct.withArgs('state').resolves(['ny', 'qc']);

    const res = await request(app).get('/api/sightings/filter-options');
    expect(res.status).to.equal(200);
    expect(res.body.shapes).to.include('triangle');
    expect(res.body.countries).to.include('us');
    sinon.assert.calledThrice(stubDistinct);
  });

  it('returns GeoJSON correctly', async () => {
    stubGeoJSON.resolves([
      {
        _id: 1,
        location: { coordinates: [-73.6, 45.5] },
        city: 'Montreal'
      }
    ]);
    const res = await request(app).get('/api/sightings/geojson');
    expect(res.status).to.equal(200);
    expect(res.body.type).to.equal('FeatureCollection');
    expect(res.body.features).to.have.length(1);

    sinon.assert.calledOnce(stubGeoJSON);
  });

  it('handles DB error properly', async () => {
    stubPaginated.rejects(new Error('Database down'));
    const res = await request(app).get('/api/sightings');
    expect(res.status).to.equal(500);
    expect(res.body.error).to.equal('Failed to fetch sightings');
  });
});
