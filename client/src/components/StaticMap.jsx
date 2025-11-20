import { MapContainer, TileLayer } from 'react-leaflet';
import { Icon } from 'leaflet';
import MarkerClusters from './MarkerClusters';
import 'leaflet/dist/leaflet.css';
import './Map.css';
// user webp for better performance
import markerImage from '../assets/ufo.webp';

/**
 * StaticMap
 * ---------
 * A non-interactive map component for the story section that displays
 * all sightings with clusters. Users cannot zoom, pan, or click markers.
 */
const defaultIcon = new Icon({
  iconUrl: markerImage,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34]
});

function StaticMap({
  sightings = [],
  loading = false,
  error = null,
  center = [20, 0],
  zoom = 2,
  tileUrl = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
  attribution =
    '&copy; <a href="https://carto.com/attributions">CARTO</a> | &copy; OpenStreetMap contributors',
  clusterOptions = {
    chunkedLoading: true,
    maxClusterRadius: 60,
    spiderfyOnMaxZoom: false,
    showCoverageOnHover: false,
    zoomToBoundsOnClick: false
  }
}) {
  let loadingOverlay = null;
  if (loading && !error) {
    loadingOverlay = <div className="static-map__loading">Loading global sightings...</div>;
  }

  let clusterLayer = null;
  if (!loading && !error) {
    
    clusterLayer = <MarkerClusters
      sightings={sightings}
      icon={defaultIcon}
      clusterOptions={clusterOptions}
    />;
  }

  return (
    <div className="static-map">
      {error && <div className="static-map__error">{error}</div>}
      {loadingOverlay}
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        dragging={false}
        zoomControl={false}
        attributionControl={false}
        className="static-map__canvas"
      >
        <TileLayer url={tileUrl} attribution={attribution} />
        {clusterLayer}
      </MapContainer>
    </div>
  );
}

export default StaticMap;