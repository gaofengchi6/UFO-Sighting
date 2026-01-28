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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

/**
 * StaticChart
 * ------------
 * A reusable non-interactive bar chart component that displays
 * data in a bar chart format. No view switching - just displays data.
 * 
 * @param {Array} data - Array of objects with _id and count properties
 * @param {boolean} loading - Loading state
 * @param {string|null} error - Error message
 * @param {Function} formatLabel - Optional function to format labels (default: uppercase)
 */
function StaticChart({ data = [], loading = false, error = null, formatLabel = null }) {
  if (loading) {
    return (
      <div className="static-chart-loading">
        Loading chart data...
      </div>
    );
  }

  if (error) {
    return (
      <div className="static-chart-error">
        {error}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="static-chart-error">
        No data available
      </div>
    );
  }

  const displayData = data.slice(0, 20);
  const labels = displayData.map((item) => {
    const rawLabel = item._id || 'Unknown';
    return formatLabel ? formatLabel(rawLabel) : rawLabel.toUpperCase();
  });
  const counts = displayData.map((item) => item.count || 0);

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Sightings',
        data: counts,
        backgroundColor: 'rgba(127, 212, 255, 0.7)',
        borderColor: 'rgba(127, 212, 255, 1)',
        borderWidth: 1
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        enabled: true
      }
    },
    scales: {
      x: {
        ticks: {
          color: '#2c3e50',
        },
        grid: {
          color: '#e0e0e0',
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0,
          color: '#2c3e50',
        },
        grid: {
          color: '#e0e0e0',
        },
      }
    }
  };

  return (
    <div className="static-chart-container">
      <Bar data={chartData} options={options} />
    </div>
  );
}

export default StaticChart;

