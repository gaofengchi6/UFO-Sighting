import { useState, useEffect, useCallback } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { fetchYearlyTrends, fetchShapeDistribution, fetchRegionCount } from '../services/api';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

/**
 * BarChart component displays UFO sighting statistics in a bar chart format.
 * Supports switching between Year, Shape, and Country views.
 * Reference from Assignment 1 chart code.
 *
 * @component
 * @param {Object} props - Component props
 * @param {Object} props.filters - Current active filters
 */
function BarChart({ filters }) {
  const [chartView, setChartView] = useState('year');
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Data loading function - memoized to avoid recreating on every render
  // Recreates only when filters or chartView changes
  const loadChartData = useCallback(async (view = chartView) => {
    try {
      setLoading(true);
      setError(null);
      let data;

      if (view === 'year') {
        data = await fetchYearlyTrends(filters);
      } else if (view === 'shape') {
        data = await fetchShapeDistribution(filters);
      } else if (view === 'country') {
        data = await fetchRegionCount(filters, 'country');
      }

      setChartData(data);
    } catch (err) {
      console.error('Error loading chart data:', err);
      setError('Failed to load chart data');
    } finally {
      setLoading(false);
    }
  }, [filters, chartView]);

  // Initial data loading and reload when filters change
  useEffect(() => {
    loadChartData();
  }, [loadChartData]);

  // Event handler for view change - user interaction
  const handleViewChange = (view) => {
    setChartView(view);
    loadChartData(view);
  };

  if (loading) {
    return (
      <div className="chart-container">
        <div className="chart-loading">
          <div className="loading-spinner-large"></div>
          <p>Loading chart data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="chart-container">
        <div className="chart-error">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!chartData || chartData.length === 0) {
    return (
      <div className="chart-container">
        <div className="chart-error">
          <p>No data available for the selected filters.</p>
        </div>
      </div>
    );
  }

  // Prepare chart data
  const labels = chartData.map(item => item._id || 'Unknown');
  const counts = chartData.map(item => item.count || 0);

  // Limit to top 20 items for better readability
  const displayLabels = labels.slice(0, 20);
  const displayCounts = counts.slice(0, 20);

  const data = {
    labels: displayLabels,
    datasets: [{
      label: 'Number of Sightings',
      data: displayCounts,
      backgroundColor: 'rgba(54, 162, 235, 0.2)',
      borderColor: 'rgb(54, 162, 235)',
      borderWidth: 1,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: chartView === 'year' ? 'Sightings by Year' :
          chartView === 'shape' ? 'Sightings by Shape' :
            'Sightings by Country',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>UFO Sightings Chart</h3>
        <div className="chart-view-buttons">
          <button
            className={chartView === 'year' ? 'active' : ''}
            onClick={() => handleViewChange('year')}
            type="button"
          >
            By Year
          </button>
          <button
            className={chartView === 'shape' ? 'active' : ''}
            onClick={() => handleViewChange('shape')}
            type="button"
          >
            By Shape
          </button>
          <button
            className={chartView === 'country' ? 'active' : ''}
            onClick={() => handleViewChange('country')}
            type="button"
          >
            By Country
          </button>
        </div>
      </div>
      <div className="chart-wrapper">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}

export default BarChart;

