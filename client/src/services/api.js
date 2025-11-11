// Helper function to convert a filters object into a query string
const toQueryString = (filters) => {
  const queryParts = [];
  for (const key in filters) {
    const value = filters[key];
    if (value !== undefined && value !== null && value !== '') {
      // encode key and value for URL safety
      queryParts.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
    }
  }
  return queryParts.length ? `?${queryParts.join('&')}` : '';
};

// fetch API utility functions
export const fetchSightingsGeoJSON = async (filters = {}) => {
  const query = toQueryString(filters);
  const response = await fetch(`api/sightings/geojson${query}`);
  if (!response.ok) throw new Error('Failed to fetch sightings');
  return response.json();
};

export const fetchStats = async (endpoint, filters = {}) => {
  const query = toQueryString(filters);
  const response = await fetch(`api/stats/${endpoint}${query}`);
  if (!response.ok) throw new Error(`Failed to fetch ${endpoint} stats`);
  return response.json();
};

export const fetchFilterOptions = async () => {
  const response = await fetch(`api/sightings/filter-options`);
  if (!response.ok) throw new Error('Failed to fetch filter options');
  return response.json();
};

export const fetchSightings = async (filters = {}, page = 1, limit = 50) => {
  filters.page = page;
  filters.limit = limit;
  const query = toQueryString(filters);
  const response = await fetch(`api/sightings${query}`);
  if (!response.ok) throw new Error('Failed to fetch sightings');
  return response.json();
};

/**
 * Fetch summary statistics for the analytics view
 * @param {Object} filters - Filter parameters (year, yearStart, yearEnd, shape, country, state)
 * @returns {Promise<Object>} Summary stats object
 */
export const fetchSummaryStats = async (filters = {}) => {
  return fetchStats('summary', filters);
};