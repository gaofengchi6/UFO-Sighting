export default function getCoordinates(sighting) {
  if (sighting.geometry?.coordinates) {
    const [lng, lat] = sighting.geometry.coordinates;
    return { lat, lng };
  }
  return { lat: sighting.lat, lng: sighting.lng };
}
