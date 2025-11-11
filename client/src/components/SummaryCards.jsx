/**
 * SummaryCards component displays key statistics in card format.
 *
 * @component
 * @param {Object} props - Component props
 * @param {Object} props.summaryData - Summary statistics data from API
 * @param {boolean} props.loading - Loading state
 */
function SummaryCards({ summaryData, loading }) {
  if (loading) {
    return (
      <div className="summary-cards">
        <div className="summary-card loading">
          <div className="card-skeleton"></div>
        </div>
        <div className="summary-card loading">
          <div className="card-skeleton"></div>
        </div>
        <div className="summary-card loading">
          <div className="card-skeleton"></div>
        </div>
      </div>
    );
  }

  if (!summaryData) {
    return null;
  }

  const totalSightings = summaryData.totalSightings?.[0]?.count || 0;
  const peakYear = summaryData.peakYear?.[0]?._id || 'N/A';
  const topShape = summaryData.topShape?.[0]?._id || 'N/A';

  return (
    <div className="summary-cards">
      <div className="summary-card">
        <div className="card-label">Total Sightings</div>
        <div className="card-value">{totalSightings.toLocaleString()}</div>
      </div>
      <div className="summary-card">
        <div className="card-label">Peak Year</div>
        <div className="card-value">{peakYear}</div>
      </div>
      <div className="summary-card">
        <div className="card-label">Top Shape</div>
        <div className="card-value">{topShape}</div>
      </div>
    </div>
  );
}

export default SummaryCards;

