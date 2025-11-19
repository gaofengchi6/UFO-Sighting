import { MapContainer, TileLayer } from 'react-leaflet';
import { Icon } from 'leaflet';
import MarkerClusters from './MarkerClusters';
import SightingPopup from './SightingPopup';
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

const defaultIcon = new Icon({
  iconUrl: markerImage,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34]
});

const defaultRenderPopup = (sighting) => {
  return <SightingPopup sighting={sighting} />;
};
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
  style = {}
}) {
  const containerStyle = style.height ? style : { height: '100%', width: '100%', ...style };
  return (
    <div className={className} style={containerStyle}>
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
