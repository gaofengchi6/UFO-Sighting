// test/stats.test.mjs
/* global describe, it, beforeEach */
import express from 'express';
import request from 'supertest';
import { expect } from 'chai';
import statsRouter from '../routers/stats.js';

let app;

describe('GET /api/stats (stubbed routes)', () => {
  beforeEach(() => {
    app = express();
    app.use('/api/stats', statsRouter);
  });

  it('GET /api/stats/region-count returns 501 Not Implemented', async () => {
    const res = await request(app).get('/api/stats/region-count?year_start=2000&year_end=2020');
    expect(res.status).to.equal(501);
    expect(res.body).to.have.property('error', 'Not Implemented');
  });

  it('GET /api/stats/shape-distribution returns 501 Not Implemented', async () => {
    const res = await request(app).get('/api/stats/shape-distribution?country=ca');
    expect(res.status).to.equal(501);
    expect(res.body).to.have.property('error', 'Not Implemented');
  });
});