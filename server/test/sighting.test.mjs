import express from 'express';
import request from 'supertest';
import sinon from 'sinon';
import { expect } from 'chai'; 
import router from '../routers/sighting.js';
import { db } from '../db/db.js';

describe('GET /api/sightings (Stubbed DB)', () => {
  let app;
  let stubGetAllSightings;
  before(() => {
    app = express();
    app.use('/api/sightings', router);
  });

  beforeEach(() => {
    stubGetAllSightings = sinon.stub(db, 'getAllSightings').resolves([
      { 
        _id: 'mock1', 
        date: '10/10/1949 20:30', 
        shape: 'cylinder', 
        country: 'us' 
      },
      { 
        _id: 'mock2', 
        date: '11/11/1950 10:00', 
        shape: 'circle', 
        country: 'ca' 
      },
    ]);
  });

  afterEach(() => {
    sinon.restore(); 
  });

  it('should respond with a JSON array and status 200 using mock data', async () => {
    const response = await request(app).get('/api/sightings');
    
    expect(response.statusCode).to.equal(200);
    expect(response.type).to.equal('application/json');
    expect(response.body).to.be.an('array');
    expect(response.body[0]).to.have.property('shape', 'cylinder'); 
  });

  it('no params -> calls db.getAllSightings with empty filter object', async () => {
    await request(app).get('/api/sightings');

    sinon.assert.calledWithMatch(stubGetAllSightings, {});
  });



  it('should handle invalid parameters and still call DB (route processing)', async () => {
    await request(app).get('/api/sightings?invalid_param=xyz');
    sinon.assert.called(stubGetAllSightings); 
  });


});