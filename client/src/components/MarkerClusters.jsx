import { useMap } from 'react-leaflet';
import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet.markercluster';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';

// Accepts sightings, icon, clusterOptions, renderPopup, onMarkerClick
export default function MarkerClusters({
  sightings,
  icon,
  clusterOptions,
  renderPopup,
  onMarkerClick
}) {
  const map = useMap();
  useEffect(() => {
    if (!map || !sightings.length) return;
    const markerCluster = L.markerClusterGroup(clusterOptions);
    sightings.forEach(s => {
      const marker = L.marker([s.lat, s.lng], { icon })
        .bindPopup(renderPopup(s));
      if (onMarkerClick) {
        marker.on('click', () => onMarkerClick(s));
      }
      markerCluster.addLayer(marker);
    });
    map.addLayer(markerCluster);
    return () => {
      map.removeLayer(markerCluster);
    };
  }, [map, sightings, icon, clusterOptions, renderPopup, onMarkerClick]);

  return null;
}
