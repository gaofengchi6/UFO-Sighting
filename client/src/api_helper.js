export async function fetchSightings({ year, shape, country } = {}) {
  const params = new URLSearchParams();
  if (year) params.append('year', year);
  if (shape) params.append('shape', shape);
  if (country) params.append('country', country);

  const response = await fetch(`/api/sightings?{params.toString()}`);
  if (!response.ok) {
    throw new Error('Failed to fetch sightings');
  }

  return response.json();
}