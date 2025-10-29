import { expect } from 'chai';
import request from 'supertest';
import { db } from '../db/db.js';
import express from 'express';
import sinon from 'sinon';
import sightingRouter from '../routers/sighting.js';

describe.skip('GET /api/sightings', function() {
  let app;

  before(async () => {

    app = express();
    app.use(express.json());
    app.use('/api/sightings', sightingRouter);

    sinon.stub(db, 'getAllSightings').resolves([
      { shape: 'circle', country: 'us', date: '1999-07-01' },
      { shape: 'circle', country: 'ca', date: '2001-05-15' },
      { shape: 'circle', country: 'us', date: '2005-09-23' },
    ]);
  });

  after(async () => {
    await db.close();
  });

  it('should return an array of sightings', async () => {
    const res = await request(app).
      get('/api/sightings').
      expect(200);

    expect(res.body).to.be.an('array');
  });

  it('should filter by shape', async () => {
    const res = await request(app).
      get('/api/sightings?shape=circle').
      expect(200);

    expect(res.body).to.be.an('array');

    res.body.forEach(sighting => {
      expect(sighting.shape.toLowerCase()).to.include('circle');
    });
  });

  it('should handle invalid parameters', async () => {
    const res = await request(app).
      get('/api/sightings?year=notayear').
      expect(200); 

    expect(res.body).to.be.an('array');
  });
});