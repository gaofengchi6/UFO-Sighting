export default function SightingPopup({ sighting }) {
  const properties = sighting.properties || sighting;

  return (
    <div>
      <b>{properties.name || 'UFO Sighting'}</b>
      {properties.date && <div>Date: {properties.date}</div>}
      {properties.shape && <div>Shape: {properties.shape}</div>}
      {properties.city && <div>City: {properties.city}</div>}
      {properties.state && <div>State: {properties.state}</div>}
      {properties.country && <div>Country: {properties.country}</div>}
      {properties.durationSeconds &&
        <div>Duration: {properties.durationSeconds} seconds</div>
      }
      {properties.comments &&
        <div>
          Comments:{' '}
          {properties.comments.length > 100
            ? properties.comments.substring(0, 100) + '...'
            : properties.comments}
        </div>
      }
    </div>
  );
}
