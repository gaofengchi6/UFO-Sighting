/* eslint-env mocha */

import * as chai from 'chai';
import sinon from 'sinon';
import request from 'supertest';
import express from 'express';
process.env.NODE_ENV = 'test';
import statsRouter from '../routers/stats.js';
import { db } from '../db/db.js';

const { expect } = chai;

describe('Stats Router (Sinon Stub Version)', () => {
  let app;
  let stubRegion;
  let stubShapes;
  let stubTrends;
  let stubSummary;

  before(() => {
    process.env.NODE_ENV = 'test';
    app = express();
    app.use('/api/stats', statsRouter);
  });

  beforeEach(() => {
    stubRegion = sinon.stub(db, 'getRegionStats');
    stubShapes = sinon.stub(db, 'getShapeDistribution');
    stubTrends = sinon.stub(db, 'getYearlyTrends');
    stubSummary = sinon.stub(db, 'getSummaryStats');
  });

  afterEach(() => {
    sinon.restore();
  });

  it('returns region stats', async () => {
    stubRegion.resolves([{ _id: 'us', count: 100 }]);

    const res = await request(app).get('/api/stats/region-count');

    expect(res.status).to.equal(200);
    expect(res.body[0]._id).to.equal('us');
    sinon.assert.calledOnce(stubRegion);
  });

  it('returns shape stats', async () => {
    stubShapes.resolves([{ _id: 'disk', count: 10 }]);

    const res = await request(app).get('/api/stats/shape-distribution');

    expect(res.status).to.equal(200);
    expect(res.body.length).to.equal(1);
  });

  it('returns yearly trends', async () => {
    stubTrends.resolves([{ _id: '2010', count: 20 }]);

    const res = await request(app).get('/api/stats/yearly-trends');

    expect(res.status).to.equal(200);
  });

  it('returns summary stats', async () => {
    stubSummary.resolves({ totalSightings: 100 });

    const res = await request(app).get('/api/stats/summary');

    expect(res.status).to.equal(200);
    expect(res.body.totalSightings).to.equal(100);
  });

  it('handles DB error gracefully', async () => {
    stubSummary.rejects(new Error('bad db'));

    const res = await request(app).get('/api/stats/summary');

    expect(res.status).to.equal(500);
  });
});
