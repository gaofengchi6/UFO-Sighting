import { useMap } from 'react-leaflet';
import { useEffect } from 'react';
import L from 'leaflet';
import { createRoot } from 'react-dom/client';
import 'leaflet.markercluster';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import SightingPopup from './SightingPopup';

// Accepts sightings, icon, clusterOptions, onMarkerClick
export default function MarkerClusters({
  sightings,
  icon,
  clusterOptions,
  onMarkerClick
}) {
  const map = useMap();
  
  useEffect(() => {
    if (!map || !sightings.length) return;
    
    const markerCluster = L.markerClusterGroup(clusterOptions);
    
    sightings.forEach(sighting => {
      let lat; 
      let lng;
      
      if (sighting.geometry && sighting.geometry.coordinates) {
        // geojson format: [lng, lat]
        [lng, lat] = sighting.geometry.coordinates;
      } else {
        lat = sighting.lat;
        lng = sighting.lng;
      }
      // Skip if coordinates are invalid
      if (lat === undefined || lng === undefined || lat === null || lng === null) {
        return;
      }

      const popupContainer = L.DomUtil.create('div');
      const root = createRoot(popupContainer);
      root.render(<SightingPopup sighting={sighting} />);

      const marker = L.marker([lat, lng], { icon })
        .bindPopup(popupContainer);
      
      if (onMarkerClick) {
        marker.on('click', () => onMarkerClick(sighting));
      }
      
      markerCluster.addLayer(marker);
    });
    map.addLayer(markerCluster);
    
    return () => {
      map.removeLayer(markerCluster);
    };
  }, [map, sightings, icon, clusterOptions, onMarkerClick]);

  return null;
}