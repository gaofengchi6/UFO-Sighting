import { useEffect, useRef } from 'react';
import L from 'leaflet';
import Supercluster from 'supercluster';
import 'leaflet/dist/leaflet.css';
import getCoordinates from './getCoordinates.js';
import createClusterMarker from './createClusterMarker.js';
import createSightingMarker from './createSightingMarker.js';

const SightingsMap = ({
  sightings = [],
  center = [45.5, -73.6],
  zoom = 11,
  tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  onMarkerClick,
  className = '',
  style = {},
  loading = false
}) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef(new Map());
  const superclusterRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current) return;
    mapInstanceRef.current = L.map(mapRef.current, {
      center,
      zoom,
      zoomControl: true,
      preferCanvas: true
    });

    L.tileLayer(tileUrl, {
      attribution: '© OpenStreetMap contributors'
    }).addTo(mapInstanceRef.current);
    // Mostly are default value from supercluster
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

  // Update data
  useEffect(() => {
    const map = mapInstanceRef.current;
    const supercluster = superclusterRef.current;
    if (!map || !supercluster) return;
    const points = sightings
      .map((sighting, index) => {
        const coords = getCoordinates(sighting);
        if (!coords?.lat || !coords?.lng) return null;
        return {
          type: 'Feature',
          geometry: {
            type: 'Point',
            // Lower percision for better performance
            // https://docs.mapbox.com/help/dive-deeper/geojson-coordinate-precision/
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
    updateClusters();
    map.on('moveend', updateClusters);

    function updateClusters() {
      const bounds = map.getBounds();
      const zoom = map.getZoom();
      const clusters = supercluster.getClusters(
        [bounds.getWest(), bounds.getSouth(), bounds.getEast(), bounds.getNorth()],
        zoom
      );
      renderClusters(clusters, zoom);
    }

    function renderClusters(clusters, zoom) {
      const newMarkers = new Map();
      clusters.forEach(cluster => {
        const isCluster = cluster.properties.cluster;
        const [lng, lat] = cluster.geometry.coordinates;
        const id = isCluster ? `cluster-${cluster.id}` : `marker-${cluster.properties.id}`;
        if (markersRef.current.has(id)) {
          newMarkers.set(id, markersRef.current.get(id));
          markersRef.current.delete(id);
        } else {
          const marker = isCluster
            ? createClusterMarker(cluster, lat, lng, zoom, supercluster, map, markersRef)
            : createSightingMarker(cluster, lat, lng, onMarkerClick);

          if (marker) {
            newMarkers.set(id, marker);
            marker.addTo(map);
          }
        }
      });
      markersRef.current.forEach(marker => map.removeLayer(marker));
      markersRef.current = newMarkers;
    }
    // Cleanup
    return () => {
      map.off('moveend', updateClusters);
      markersRef.current.forEach(m => map.removeLayer(m));
      markersRef.current.clear();
    };
  }, [sightings, onMarkerClick, loading]);

  return (
    <div className={`map-container ${className}`} style={style}>
      <div
        ref={mapRef}
        className="leaflet-map-inner"
        style={{ height: '100%', width: '100%' }}
      />
      {loading &&
        <div className="map-loading-overlay">
          <div className="loading-spinner-large"></div>
          <p>Loading sightings...</p>
        </div>
      }
    </div>
  );
};

export default SightingsMap;


// References : 
// codesandbox.io/p/sandbox/react-leaflet-supercluster-74p1b?file=%2Fsrc%2FApp.js%3A16%2C4
// eslint-disable-next-line @stylistic/max-len
// https://ucdavisdatalab.github.io/workshop_web_maps/add-a-popup.html#:~:text=now%20look%20like%3A-,%2F%2Fadd%20food%20points%20from%20the%20GeoJSON%20(campus_food.,properties.
// https://andrejgajdos.com/leaflet-developer-guide-to-high-performance-map-visualizations-in-react/
// clusters using supercluster from https://github.com/mapbox/supercluster for performance