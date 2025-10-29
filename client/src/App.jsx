import './App.css';
import { useEffect, useState } from 'react';
import { fetchSightings } from './api_helper';
import Filters from './components/Filters';
import SightingsList from './components/SightingsList';

function App() {
  const [filters, setFilters] = useState({});
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const result = await fetchSightings();
        setData(result);
      } catch (err) {
        setError(err.message);
      }
    }
    loadData();
  }, []);

  const handleFilterSubmit = async (newFilters) => {
    try {
      setError(null);
      const result = await fetchSightings(newFilters);
      setData(result);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app">
      <h1>UFO Sightings</h1>
      <Filters onFilter={handleFilterSubmit} />
      {error && <p className="error">Error: {error}</p>}
      
      {!error && <SightingsList data={data} />}
    </div>
  );
}

export default App;