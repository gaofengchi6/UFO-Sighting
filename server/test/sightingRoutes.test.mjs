/* eslint-disable no-undef */
// test/sightingRoutes.test.mjs
import request from 'supertest';
import sinon from 'sinon';
import { expect } from 'chai';
import app from '../app.mjs';
import { db } from '../db/db.js';

describe('GET /api/sightings', () => {
  beforeEach(() => {
    sinon.stub(db, 'connect').resolves();
    sinon.stub(db, 'setCollection').resolves();
  });

  afterEach(() => {
    sinon.restore();
  });

  it('returns 200 and list of sightings', async () => {
    const fakeData = [{ shape: 'circle', country: 'us', date: '2023-01-01' }];
    sinon.stub(db, 'getAllSightings').resolves(fakeData);

    const res = await request(app).get('/api/sightings');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal(fakeData);
  });
});
