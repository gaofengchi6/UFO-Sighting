import L from 'leaflet';
import markerImage from '../../assets/ufo.webp';
import createPopupContent from './createPopupContent.js';

// Creates and returns a Leaflet marker for a given sighting
export default function createSightingMarker(sighting, lat, lng, onMarkerClick) {
  const originalData = sighting.properties?.originalData || sighting;

  const icon = L.icon({
    iconUrl: markerImage,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34]
  });
  const marker = L.marker([lat, lng], { icon });
  marker.bindPopup(createPopupContent(originalData), {
    maxWidth: 300,
    className: 'sighting-popup',
    autoClose: true,
    closeOnClick: true
  });
  if (onMarkerClick) {
    marker.on('click', (e) => {
      onMarkerClick(originalData);
      L.DomEvent.stopPropagation(e);
    });
  }
  return marker;
}
