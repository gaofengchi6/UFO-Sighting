import SightingsMap from './components/SightingsMap';
import AnalyticsView from './components/AnalyticsView';
import './App.css';
import { useState, useEffect, useCallback } from 'react';
import FiltersPanel from './components/FiltersPanel';
import { fetchSightingsGeoJSON, fetchFilterOptions} from './services/api';
import ufoImage from './assets/logo.png';
function App() {
  const [currentView, setCurrentView] = useState('map');
  const [sightings, setSightings] = useState([]);
  const [filters, setFilters] = useState({});
  const [filterOptions, setFilterOptions] = useState({ shapes: [], countries: [], states: [] });
  const [stats, setStats] = useState({ total: 0, filtered: 0, lastUpdate: '' });
  const [loading, setLoading] = useState({ sightings: false, filters: false });
  const [error, setError] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Load filter options on mount
  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        setLoading(prev => ({ ...prev, filters: true }));
        const options = await fetchFilterOptions();
        setFilterOptions(options);
      } catch (err) {
        console.error('Error loading filter options:', err);
        setError('Failed to load filter options');
      } finally {
        setLoading(prev => ({ ...prev, filters: false }));
      }
    };

    loadFilterOptions();
  }, []);

  // Load default sightings (2010) on first load
  useEffect(() => {
    const loadDefaultSightings = async () => {
      try {
        setLoading(prev => ({ ...prev, sightings: true }));
        setError(null);

        // Load sightings 2010 by default
        const defaultFilters = { year: '2010' };
        const geoJSON = await fetchSightingsGeoJSON(defaultFilters);
        const features = geoJSON.type === 'FeatureCollection' ? geoJSON.features : [];
        setSightings(features);

        setStats({
          filtered: features.length,
          lastUpdate: new Date().toLocaleDateString()
        });

      } catch (err) {
        console.error('Error loading default sightings:', err);
        setError('Failed to load default sightings');
        setSightings([]);
      } finally {
        setLoading(prev => ({ ...prev, sightings: false }));
      }
    };

    loadDefaultSightings();
  }, []);

  // Load sightings and stats when filters are applied
  const loadData = useCallback(async (currentFilters) => {
    try {
      setLoading(prev => ({ ...prev, sightings: true }));
      setError(null);

      // Load sightings with current filters
      const geoJSON = await fetchSightingsGeoJSON(currentFilters);
      const features = geoJSON.type === 'FeatureCollection' ? geoJSON.features : [];
      setSightings(features);

      setStats({
        filtered: features.length,
        lastUpdate: new Date().toLocaleDateString()
      });

    } catch (err) {
      console.error('Error loading data:', err);
      setError('Failed to load sightings data');
      setSightings([]);
    } finally {
      setLoading(prev => ({ ...prev, sightings: false }));
      // Close mobile filters after applying
      setMobileFiltersOpen(false);
    }
  }, []);

  const applyFilters = (newFilters) => {
    setFilters(newFilters);
    loadData(newFilters);
  };

  const clearFilters = () => {
    const emptyFilters = {};
    setFilters(emptyFilters);
    // Load default data when clearing filters
    loadData({ year: '2010' });
    // Close mobile filters after clearing
    setMobileFiltersOpen(false);
  };
  
  const toggleMobileFilters = () => {
    setMobileFiltersOpen(!mobileFiltersOpen);
  };

  return (
    <div className="ufo-app">
      <header className="app-header">
        <h1>UFO Sightings Map</h1>
        <img src={ufoImage} alt="UFO Logo" id="ufo-logo" />
        <nav className="view-switcher">
          <button
            className={currentView === 'map' ? 'active' : ''}
            onClick={() => setCurrentView('map')}
            type="button"
          >
            Map View
          </button>
          <button
            className={currentView === 'analytics' ? 'active' : ''}
            onClick={() => setCurrentView('analytics')}
            type="button"
          >
            Analytics View
          </button>
        </nav>
      </header>

      <div className="app-content">
        {/* Filters Panel */}
        <aside className={`filters-sidebar ${mobileFiltersOpen ? 'mobile-open' : ''}`}>
          <FiltersPanel
            initialFilters={filters}
            filterOptions={filterOptions}
            loading={loading.filters}
            onApplyFilters={applyFilters}
            onClearFilters={clearFilters}
            onMobileClose={() => setMobileFiltersOpen(false)}
          />
        </aside>

        {/* Main Content Area */}
        <main className={currentView === 'map' ? 'map-container' : 'analytics-container'}>
          {currentView === 'map' ?
            <>
              <SightingsMap
                sightings={sightings}
                center={[40, -98]}
                zoom={4}
                clusterOptions={{
                  maxClusterRadius: 60,
                  spiderfyOnMaxZoom: true,
                  showCoverageOnHover: true
                }}
              />
              
              {error &&
                <div className="error-banner">
                  {error}
                </div>
              }

              {loading.sightings &&
                <div className="loading-overlay">
                  <div className="loading-spinner-large"></div>
                  <p>Loading sightings...</p>
                </div>
              }
            </>
            :
            <AnalyticsView filters={filters} />
          }
        </main>
      </div>

      {/* Mobile Filter Toggle Button */}
      <button 
        className={`mobile-filter-toggle ${mobileFiltersOpen ? 'filter-open' : ''}`}
        onClick={toggleMobileFilters}
        type="button"
      >
        {mobileFiltersOpen ? '✕' : '☰'}
      </button>

      {/* Stats Footer */}
      <footer className="stats-footer">
        <div className="stats-container">
          <div className="stat-item">
            <span className="stat-label">Filtered:</span>
            <span className="stat-value">{stats.filtered.toLocaleString()}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Last Updated:</span>
            <span className="stat-value">{stats.lastUpdate}</span>
          </div>
        </div>
        <div className="footer-attribution">
          <div className="footer-team">
            <span>By Alexander Roxas & Fengchi Gao</span>
          </div>
          <div className="footer-data-source">
            <span>Data from </span>
            <a
              href="https://nuforc.org/databank/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              National UFO Reporting Center (NUFORC)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;