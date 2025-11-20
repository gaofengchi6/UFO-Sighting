export default function createPopupContent(sighting) {
  const props = sighting.properties || sighting;

  return `
    <div class="popup-content">
      <strong>UFO Sighting</strong>
      ${props.date ? `<div><small>Date:</small> ${props.date}</div>` : ''}
      ${props.shape ? `<div><small>Shape:</small> ${props.shape}</div>` : ''}
      ${props.city || props.state || props.country ? 
        `<div><small>Location:</small> ${[props.city, props.state, props.country].
          filter(Boolean).join(', ')}</div>` 
        : ''}
      ${props.durationSeconds ?
        `<div><small>Duration:</small> ${props.durationSeconds}s</div>` : ''}
      ${props.comments ? `<div><small>Comments:</small> ${
        props.comments.length > 100 ? props.comments.slice(0, 100) + '...' : props.comments
      }</div>` : ''}
    </div>
  `;
}
