import { useEffect, useRef } from 'react';
import L from 'leaflet';
import Supercluster from 'supercluster';
import 'leaflet/dist/leaflet.css';
import './Map.css';
import getCoordinates from './map/getCoordinates.js';
import createClusterMarker from './map/createClusterMarker.js';
import createSightingMarker from './map/createSightingMarker.js';

/**
 * StaticMap
 * ---------
 * A non-interactive map component for the story section that displays
 * all sightings with clusters. Users cannot zoom, pan, or click markers.
 * Uses the same Supercluster approach as SightingsMap for consistency.
 */
function StaticMap({
  sightings = [],
  loading = false,
  error = null,
  center = [20, 0],
  zoom = 2,
  tileUrl = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
  attribution =
    '&copy; <a href="https://carto.com/attributions">CARTO</a> | &copy; OpenStreetMap contributors'
}) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef(new Map());
  const superclusterRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current) return;
    mapInstanceRef.current = L.map(mapRef.current, {
      center,
      zoom,
      zoomControl: false,
      preferCanvas: true,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      dragging: false,
      attributionControl: false
    });

    L.tileLayer(tileUrl, {
      attribution
    }).addTo(mapInstanceRef.current);

    // Same Supercluster configuration as SightingsMap
    superclusterRef.current = new Supercluster({
      radius: 40,
      maxZoom: 16,
      minZoom: 0,
      minPoints: 2,
      extent: 512,
      nodeSize: 64
    });

    return () => mapInstanceRef.current?.remove();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update data and render clusters
  useEffect(() => {
    const map = mapInstanceRef.current;
    const supercluster = superclusterRef.current;
    if (!map || !supercluster || loading || error) return;

    const points = sightings
      .map((sighting, index) => {
        const coords = getCoordinates(sighting);
        if (!coords?.lat || !coords?.lng) return null;
        return {
          type: 'Feature',
          geometry: {
            type: 'Point',
            // Lower precision for better performance
            coordinates: [coords.lng.toFixed(6), coords.lat.toFixed(6)]
          },
          properties: {
            ...sighting.properties,
            id: sighting.id || `sighting-${index}`,
            originalData: sighting
          }
        };
      })
      .filter(Boolean);

    supercluster.load(points);
    
    // Render clusters for current view (static map, so no moveend handler needed)
    const bounds = map.getBounds();
    const currentZoom = map.getZoom();
    const clusters = supercluster.getClusters(
      [bounds.getWest(), bounds.getSouth(), bounds.getEast(), bounds.getNorth()],
      currentZoom
    );

    // Clear existing markers
    markersRef.current.forEach(marker => map.removeLayer(marker));
    markersRef.current.clear();

    // Render new clusters
    clusters.forEach(cluster => {
      const isCluster = cluster.properties.cluster;
      const [lng, lat] = cluster.geometry.coordinates;
      
      const marker = isCluster
        ? createClusterMarker(cluster, lat, lng, currentZoom, supercluster, map, markersRef)
        : createSightingMarker(cluster, lat, lng);

      if (marker) {
        const id = isCluster ? `cluster-${cluster.id}` : `marker-${cluster.properties.id}`;
        markersRef.current.set(id, marker);
        marker.addTo(map);
      }
    });
  }, [sightings, loading, error]);

  return (
    <div className="static-map">
      {error && <div className="static-map__error">{error}</div>}
      {loading && !error && <div className="static-map__loading">Loading global sightings...</div>}
      <div
        ref={mapRef}
        className="static-map__canvas leaflet-map-inner"
        style={{ height: '100%', width: '100%' }}
      />
    </div>
  );
}

export default StaticMap;