/* eslint-env mocha */
import * as chai from 'chai';
import { transformCSVRow } from '../utils/importUFOData.mjs';
const { expect } = chai;

describe('UFO Data Transformation Logic', () => {
  it('should transform valid CSV row correctly', () => {
    const csvRow = {
      datetime: '2020-01-01 20:00',
      city: 'city',
      state: 'state',
      country: 'country',
      shape: 'circle',
      // eslint-disable-next-line camelcase
      duration_seconds: '300',
      // eslint-disable-next-line camelcase
      duration_hours_or_min: '5 minutes',
      comments: 'comments',
      datePosted: '2020-01-01',
      latitude: '11.1111',
      longitude: '-22.2222'
    };
    const result = transformCSVRow(csvRow);
    expect(result).to.deep.equal({
      date: '2020-01-01 20:00',
      city: 'city',
      state: 'state',
      country: 'country',
      shape: 'circle',
      durationSeconds: '300',
      durationHM: '5 minutes',
      comments: 'comments',
      datePosted: '2020-01-01',
      location: {
        type: 'Point',
        coordinates: [-22.2222, 11.1111]
      }
    });
  });

  it('should return null for invalid coordinates', () => {
    const invalidRows = [
      { latitude: '0', longitude: '0' },
      { latitude: 'invalid', longitude: '-22.2222' },
      { latitude: '11.1111', longitude: 'invalid' },
      { latitude: '', longitude: '-22.2222' },
      { latitude: '11.1111', longitude: '' }
    ];
    invalidRows.forEach(row => {
      const result = transformCSVRow({ ...row });
      expect(result).to.be.null;
    });
  });
});