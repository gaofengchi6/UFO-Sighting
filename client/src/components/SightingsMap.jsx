import { MapContainer, TileLayer } from 'react-leaflet';
import { Icon } from 'leaflet';
import MarkerClusters from './MarkerClusters';
import 'leaflet/dist/leaflet.css';
import markerImage from '../assets/marker.png';
import './Map.css';
// Default props
const defaultProps = {
  center: [45.5, -73.6],
  zoom: 11,
  tileUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  clusterOptions: {
    chunkedLoading: true,
    maxClusterRadius: 50,
    spiderfyOnMaxZoom: true,
    showCoverageOnHover: true,
    zoomToBoundsOnClick: true
  },
  sightings: []
};

// Default icon
const defaultIcon = new Icon({
  iconUrl: markerImage,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34]
});

// Default popup renderer
const defaultRenderPopup = sighting => `
  <div>
    <b>${sighting.name}</b>
    ${sighting.type ? `<br>Type: ${sighting.type}` : ''}
    ${sighting.date ? `<br>Date: ${sighting.date}` : ''}
    ${sighting.description ? `<br>${sighting.description}` : ''}
  </div>`;

// Main map component
export default function SightingsMap({
  sightings = defaultProps.sightings,
  center = defaultProps.center,
  zoom = defaultProps.zoom,
  tileUrl = defaultProps.tileUrl,
  attribution = defaultProps.attribution,
  clusterOptions = defaultProps.clusterOptions,
  onMarkerClick,
  renderPopup = defaultRenderPopup,
  icon = defaultIcon,
  className = '',
  style = { height: '100vh', width: '100%' }
}) {
  return (
    <div className={className} style={style}>
      <MapContainer center={center} zoom={zoom} style={{ height: '100%', width: '100%' }}>
        <TileLayer url={tileUrl} attribution={attribution} />
        
        <MarkerClusters
          sightings={sightings}
          icon={icon}
          clusterOptions={clusterOptions}
          onMarkerClick={onMarkerClick}
          renderPopup={renderPopup}
        />
      </MapContainer>
    </div>
  );
}
