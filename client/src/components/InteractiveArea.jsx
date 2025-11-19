import { useState, useEffect, useCallback } from 'react';
import FiltersPanel from './FiltersPanel';
import SightingsMap from './SightingsMap';
import AnalyticsView from './AnalyticsView';
import { fetchSightingsGeoJSON, fetchFilterOptions } from '../services/api';

function InteractiveArea() {
  const [filters, setFilters] = useState({});
  const [sightings, setSightings] = useState([]);
  const [filterOptions, setFilterOptions] = useState({
    shapes: [],
    countries: [],
    states: []
  });
  const [loading, setLoading] = useState({ filters: false, map: false });
  const [error, setError] = useState(null);
  const [hasAppliedFilters, setHasAppliedFilters] = useState(false);

  // Load filter options on mount
  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        setLoading((prev) => ({ ...prev, filters: true }));
        const options = await fetchFilterOptions();
        setFilterOptions(options);
      } catch (err) {
        console.error('Error loading filter options:', err);
        setError('Failed to load filter options');
      } finally {
        setLoading((prev) => ({ ...prev, filters: false }));
      }
    };
    loadFilterOptions();
  }, []);

  const loadSightingsData = useCallback(async (activeFilters) => {
    try {
      setLoading((prev) => ({ ...prev, map: true }));
      setError(null);
      const geojson = await fetchSightingsGeoJSON(activeFilters);
      const features = geojson.type === 'FeatureCollection' ? geojson.features : [];
      setSightings(features);
    } catch (err) {
      console.error('Error loading sightings:', err);
      setError('Failed to load sightings data');
      setSightings([]);
    } finally {
      setLoading((prev) => ({ ...prev, map: false }));
    }
  }, []);

  const applyFilters = (newFilters) => {
    setFilters(newFilters);
    setHasAppliedFilters(true);
    loadSightingsData(newFilters);
  };

  const clearFilters = () => {
    setFilters({});
    setSightings([]);
    setHasAppliedFilters(false);
  };

  return (
    <div className="interactive-area">
      <div className="interactive-layout">
        <aside className="interactive-filters">
          <FiltersPanel
            initialFilters={filters}
            filterOptions={filterOptions}
            loading={loading.filters}
            onApplyFilters={applyFilters}
            onClearFilters={clearFilters}
          />
        </aside>
        <div className="interactive-main">
          <div className="interactive-map">
            {hasAppliedFilters ? (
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
                {error && <div className="error-banner">{error}</div>}
                {loading.map && (
                  <div className="loading-overlay">
                    <div className="loading-spinner-large"></div>
                    <p>Loading sightings...</p>
                  </div>
                )}
              </>
            ) : (
              <div className="interactive-placeholder">
                <p>Apply filters to explore the data</p>
              </div>
            )}
          </div>
          <div className="interactive-analytics">
            {hasAppliedFilters ? (
              <AnalyticsView filters={filters} />
            ) : (
              <div className="interactive-placeholder">
                <p>Apply filters to see analytics</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default InteractiveArea;

