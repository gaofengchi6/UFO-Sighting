import { useState, useEffect } from 'react';
import { fetchSummaryStats } from '../services/api';
import SummaryCards from './SummaryCards';
import BarChart from './BarChart';

/**
 * AnalyticsView component displays statistics and charts for UFO sightings.
 *
 * @component
 * @param {Object} props - Component props
 * @param {Object} props.filters - Current active filters
 */
function AnalyticsView({ filters }) {
  const [summaryData, setSummaryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadSummaryData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchSummaryStats(filters);
        setSummaryData(data);
      } catch (err) {
        console.error('Error loading summary stats:', err);
        setError('Failed to load summary statistics');
      } finally {
        setLoading(false);
      }
    };

    loadSummaryData();
  }, [filters]);

  return (
    <div className="analytics-view">
      <div className="analytics-header">
        <h2>Analytics Dashboard</h2>
        <p className="analytics-description">
          Explore UFO sighting statistics and trends based on your current filters.
        </p>
      </div>
      {error &&
        <div className="error-banner">
          {error}
        </div>
      }
      <div className="analytics-content">
        <SummaryCards summaryData={summaryData} loading={loading} />
        <BarChart filters={filters} />
      </div>
    </div>
  );
}

export default AnalyticsView;

