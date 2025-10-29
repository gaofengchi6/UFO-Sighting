import express from 'express';
import request from 'supertest';
import { expect } from 'chai';
import router from '../routers/sighting.js';
import { db } from '../db/db.js';

describe('GET /api/sightings', () => {
  let app;
  before(async () => {
    app = express();
    app.use('/api/sightings', router);
    await db.connect('ufo');
    await db.setCollection('sightings');
  });

  after(async() => {
    await db.close();
  });

  it('should respond with a JSON array', async () => {
    const response = await request(app).get('/api/sightings');
    expect(response.statusCode).to.equal(200);
    expect(response.type).to.equal('application/json');
    expect(response.body).to.be.an('array');
    expect(response.body[0]).to.have.property('shape', 'cylinder');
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

  it('should filter by country', async () => {
    const res = await request(app).
      get('/api/sightings?country=us').
      expect(200);

    expect(res.body).to.be.an('array');
    res.body.forEach(sighting => {
      expect(sighting.country.toLowerCase()).to.include('us');
    });
  });

  it('should handle invalid parameters', async () => {
    const res = await request(app).
      get('/api/sightings?year=notayear').
      expect(200);
    expect(res.body).to.be.an('array');
  });
});