import L from 'leaflet';
import createSightingMarker from './createSightingMarker.js';

export default function createClusterMarker(
  cluster,
  lat,
  lng,
  currentZoom,
  supercluster,
  map,
  markersRef
) {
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
        cursor: pointer;
      ">
        ${count}
      </div>
    `,
    className: 'cluster-div-icon',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2]
  });
  const marker = L.marker([lat, lng], { icon });
  marker.on('click', (e) => {
    const expansionZoom = supercluster.getClusterExpansionZoom(cluster.id);
    if (expansionZoom <= currentZoom) {
      const leaves = supercluster.getLeaves(cluster.id, Infinity);
      map.removeLayer(marker);
      markersRef.current.delete(`cluster-${cluster.id}`);
      leaves.forEach(leaf => {
        const [leafLng, leafLat] = leaf.geometry.coordinates;
        const individualMarker = createSightingMarker(leaf, leafLat, leafLng);

        if (individualMarker) {
          const leafId = `marker-${leaf.properties.id}`;
          markersRef.current.set(leafId, individualMarker);
          individualMarker.addTo(map);
        }
      });
    } else {
      map.setView([lat, lng], expansionZoom);
    }
    L.DomEvent.stopPropagation(e);
  });

  return marker;
}
