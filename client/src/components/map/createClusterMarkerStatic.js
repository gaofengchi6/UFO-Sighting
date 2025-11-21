import L from 'leaflet';

/**
 * Creates a non-interactive cluster marker for static maps
 * @param {Object} cluster - Cluster data from supercluster
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {L.Marker} Leaflet marker with no click handlers
 */
export default function createClusterMarkerStatic(cluster, lat, lng) {
  const count = cluster.properties.point_count;
  // Determine size based on count dynamically, max 60
  const size = Math.min(30 + Math.sqrt(count) * 2, 60);
  const icon = L.divIcon({
    html: `
      <div class="cluster-marker" style="
        width: ${size}px;
        height: ${size}px;
        background: #3498db;
        border: 3px solid white;
        border-radius: 50%;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: ${Math.min(12, 10 + count / 100)}px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        cursor: default;
      ">
        ${count}
      </div>
    `,
    className: 'cluster-div-icon',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2]
  });
  
  return L.marker([lat, lng], { icon });
}

/**
 * Creates a non-interactive individual marker for static maps
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {L.Marker} Leaflet marker with no popup or click handlers
 */
export function createStaticMarker(lat, lng) {
  const icon = L.divIcon({
    html: `
      <div style="
        width: 12px;
        height: 12px;
        background: #3498db;
        border: 2px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        cursor: default;
      "></div>
    `,
    className: 'static-marker-div-icon',
    iconSize: [12, 12],
    iconAnchor: [6, 6]
  });
  
  return L.marker([lat, lng], { icon });
}

