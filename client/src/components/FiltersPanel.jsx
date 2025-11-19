import { useState, useEffect } from 'react';
import './FiltersPanel.css';

export default function FiltersPanel({ 
  initialFilters = {}, 
  filterOptions = { shapes: [], countries: [], states: [] },
  loading = false,
  onApplyFilters,
  onClearFilters,
  onMobileClose
}) {
  const [localFilters, setLocalFilters] = useState(initialFilters);

  // Only update local filters when initialFilters change
  useEffect(() => {
    setLocalFilters(initialFilters);
  }, [initialFilters]);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters };
    
    if (value === '' || value === null || value === undefined) {
      delete newFilters[key];
    } else {
      newFilters[key] = value;
    }
    
    setLocalFilters(newFilters);
  };

  const clearFilters = () => {
    const emptyFilters = {};
    setLocalFilters(emptyFilters);
    if (onClearFilters) {
      onClearFilters();
    }
  };

  const applyFilters = () => {
    if (onApplyFilters) {
      onApplyFilters(localFilters);
    }
  };

  const hasActiveFilters = Object.keys(localFilters).length > 0;
  const hasChanges = JSON.stringify(localFilters) !== JSON.stringify(initialFilters);

  return (
    <div className="filters-panel">
      <div className="filters-header">
        <h3>Filter Sightings</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {hasActiveFilters &&
            <button 
              className="clear-filters-btn"
              onClick={clearFilters}
              type="button"
              disabled={loading}
            >
              Clear All
            </button>
          }
          {onMobileClose && 
            <button 
              className="mobile-close-btn"
              onClick={onMobileClose}
              type="button"
              aria-label="Close filters"
            >
              ✕
            </button>
          }
        </div>
      </div>

      <div className="filters-content">
        {/* Year Filter */}
        <div className="filter-group">
          <label className="filter-label">Year</label>
          <input
            type="number"
            placeholder="Enter A Specific Date"
            value={localFilters.year || ''}
            onChange={(e) => handleFilterChange('year', e.target.value)}
            disabled={loading}
            min="1900"
            max="2025"
          />
        </div>
        {/* Year Range Filter */}
        <div className="filter-group">
          <label className="filter-label">Year Range</label>
          <div className="year-range">
            <input
              type="number"
              placeholder="From"
              value={localFilters.yearStart || ''}
              onChange={(e) => handleFilterChange('yearStart', e.target.value)}
              min="1900"
              max="2025"
              disabled={loading}
            />
            <input
              type="number"
              placeholder="To"
              value={localFilters.yearEnd || ''}
              onChange={(e) => handleFilterChange('yearEnd', e.target.value)}
              min="1900"
              max="2025"
              disabled={loading}
            />
          </div>
        </div>

        {/* Country Filter */}
        <div className="filter-group">
          <label className="filter-label">Country</label>
          <select
            value={localFilters.country || ''}
            onChange={(e) => handleFilterChange('country', e.target.value)}
            disabled={loading}
          >
            <option value="">All Countries</option>
            {filterOptions.countries.map(country =>
              <option key={country} value={country}>
                {country.toUpperCase()}
              </option>
            )}
          </select>
        </div>

        {/* State Filter */}
        <div className="filter-group">
          <label className="filter-label">State/Province</label>
          <select
            value={localFilters.state || ''}
            onChange={(e) => handleFilterChange('state', e.target.value)}
            disabled={loading}
          >
            <option value="">All States</option>
            {filterOptions.states.map(state =>
              <option key={state} value={state}>
                {state}
              </option>
            )}
          </select>
        </div>

        {/* Shape Filter */}
        <div className="filter-group">
          <label className="filter-label">UFO Shape</label>
          <select
            value={localFilters.shape || ''}
            onChange={(e) => handleFilterChange('shape', e.target.value)}
            disabled={loading}
          >
            <option value="">All Shapes</option>
            {filterOptions.shapes.map(shape =>
              <option key={shape} value={shape}>
                {shape.charAt(0).toUpperCase() + shape.slice(1)}
              </option>
            )}
          </select>
        </div>
      </div>

      {/* Apply Filters Button */}
      <div className="filters-actions">
        <button
          className={`apply-filters-btn ${hasChanges ? 'has-changes' : ''}`}
          onClick={applyFilters}
          disabled={loading || !hasChanges}
          type="button"
        >
          {loading ? 'Applying...' : 'Apply Filters'}
          {hasChanges && ' *'}
        </button>
      </div>

      {loading && 
        <div className="filters-loading">
          <div className="loading-spinner"></div>
          Loading filters...
        </div>
      }
    </div>
  );
}