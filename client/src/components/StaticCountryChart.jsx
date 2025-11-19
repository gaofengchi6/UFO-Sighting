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
 * StaticCountryChart
 * ------------------
 * A non-interactive bar chart component that displays top countries
 * by UFO sighting count. No view switching - just displays country data.
 */
function StaticCountryChart({ countryData = [], loading = false, error = null }) {
  if (loading) {
    return (
      <div className="static-chart-loading">
        Loading country data...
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

  if (!countryData || countryData.length === 0) {
    return (
      <div className="static-chart-error">
        No country data available
      </div>
    );
  }

  const displayData = countryData.slice(0, 20);
  const labels = displayData.map((item) => item._id?.toUpperCase() || 'Unknown');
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
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0
        }
      }
    }
  };

  return (
    <div className="static-chart-container">
      <Bar data={chartData} options={options} />
    </div>
  );
}

export default StaticCountryChart;

