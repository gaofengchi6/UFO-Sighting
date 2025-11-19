import { useState, useEffect } from 'react';
import './NewApp.css';
import { fetchSightingsGeoJSON, fetchRegionCount, fetchShapeDistribution } from './services/api';
import StaticMap from './components/StaticMap';
import StaticChart from './components/StaticChart';

function NewApp() {
  // Static map data (2013 sightings) - will be passed to StaticMap component
  const [staticMapSightings, setStaticMapSightings] = useState([]);
  const [staticMapLoading, setStaticMapLoading] = useState(true);
  const [staticMapError, setStaticMapError] = useState(null);
  // Interactive map data (all sightings) - will be used in explore section
  const [interactiveMapSightings, setInteractiveMapSightings] = useState([]);
  const [interactiveMapLoading, setInteractiveMapLoading] = useState(true);
  const [interactiveMapError, setInteractiveMapError] = useState(null);
  // Country chart data - for static country bar chart (2013)
  const [countryData, setCountryData] = useState([]);
  const [countryLoading, setCountryLoading] = useState(true);
  const [countryError, setCountryError] = useState(null);
  // State chart data - for static state bar chart (2013)
  const [stateData, setStateData] = useState([]);
  const [stateLoading, setStateLoading] = useState(true);
  const [stateError, setStateError] = useState(null);
  // Shape chart data - for static shape bar chart (2013)
  const [shapeData, setShapeData] = useState([]);
  const [shapeLoading, setShapeLoading] = useState(true);
  const [shapeError, setShapeError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadStaticMapData() {
      try {
        setStaticMapLoading(true);
        const geojson = await fetchSightingsGeoJSON({ year: '2013' });
        if (isMounted) {
          setStaticMapSightings(geojson?.features || []);
        }
      } catch (err) {
        console.error('Failed to load static map data:', err);
        if (isMounted) {
          setStaticMapError('Unable to load map data');
        }
      } finally {
        if (isMounted) {
          setStaticMapLoading(false);
        }
      }
    }

    async function loadInteractiveMapData() {
      try {
        setInteractiveMapLoading(true);
        const geojson = await fetchSightingsGeoJSON();
        if (isMounted) {
          setInteractiveMapSightings(geojson?.features || []);
        }
      } catch (err) {
        console.error('Failed to load interactive map data:', err);
        if (isMounted) {
          setInteractiveMapError('Unable to load map data');
        }
      } finally {
        if (isMounted) {
          setInteractiveMapLoading(false);
        }
      }
    }

    async function loadCountryData() {
      try {
        setCountryLoading(true);
        const data = await fetchRegionCount({ year: '2013' }, 'country');
        if (isMounted) {
          setCountryData(data || []);
        }
      } catch (err) {
        console.error('Failed to load country data:', err);
        if (isMounted) {
          setCountryError('Unable to load country data');
        }
      } finally {
        if (isMounted) {
          setCountryLoading(false);
        }
      }
    }

    async function loadStateData() {
      try {
        setStateLoading(true);
        const data = await fetchRegionCount({ year: '2013' }, 'state');
        if (isMounted) {
          setStateData(data || []);
        }
      } catch (err) {
        console.error('Failed to load state data:', err);
        if (isMounted) {
          setStateError('Unable to load state data');
        }
      } finally {
        if (isMounted) {
          setStateLoading(false);
        }
      }
    }

    async function loadShapeData() {
      try {
        setShapeLoading(true);
        const data = await fetchShapeDistribution({ year: '2013' });
        if (isMounted) {
          setShapeData(data || []);
        }
      } catch (err) {
        console.error('Failed to load shape data:', err);
        if (isMounted) {
          setShapeError('Unable to load shape data');
        }
      } finally {
        if (isMounted) {
          setShapeLoading(false);
        }
      }
    }

    loadStaticMapData();
    loadInteractiveMapData();
    loadCountryData();
    loadStateData();
    loadShapeData();

    return () => {
      isMounted = false;
    };
  }, []);
  return (
    <div className="ufo-app">
      <header className="ufo-app__header">
        <div className="ufo-app__title-group">
          <p className="eyebrow">UFO Sightings Explorer</p>
          <h1>Dive Into the Data</h1>
          <p className="lede">
            Our explorer brings together decades of reports from across the
            globe. Every record logs where and when something unexplained was
            seen, what shape it took, and which country witnessed it. The real
            fascination lies in the patterns woven through thousands of these
            reports. What mysteries will you uncover?
          </p>
        </div>
      </header>
    
      <main className="ufo-app__content">
        <section className="story-section">
          <p>
            Instead of isolated encounters, this story looks at the patterns.
            Are there years when people spotted more UFOs than ever before? Are
            certain shapes—discs, triangles, lights—more common, and do they
            surge at specific times? Do particular countries consistently report
            more sightings, or do hotspots emerge in unexpected places?
          </p>
          <p>
            As you scroll, the narrative unfolds from a calm global snapshot to
            a hands-on investigation. It begins with the peak year, flows into a
            worldwide map, highlights the most active country, and closes with
            the most reported shape before handing control to the interactive
            explorer.
          </p>
        </section>

        <section className="highlight-section">
          <h2>Peak Sighting Year: 2013</h2>
          <p>
            2013 recorded the highest number of submissions in our dataset. A
            surge in reports from every continent surfaced. Was it cultural,
            technological, or something truly unexplained?
          </p>

          <section className="hero-map-section">
            <div className="section-heading">
              <h3>Global Snapshot in 2013</h3>
              <p>
                A static map highlighting aggregate activity and clusters across
                the world during the peak year.
              </p>
            </div>
            <StaticMap
              sightings={staticMapSightings}
              loading={staticMapLoading}
              error={staticMapError}
            />
          </section>

          <div className="peak-stats-grid">
            <div className="peak-stat-item">
              <h3>Most Active Country in 2013</h3>
              <p>
                The United States reported more sightings than any other country
                during 2013. Population, geography, or culture could explain the
                trend—or maybe something stranger.
              </p>
              <StaticChart
                data={countryData}
                loading={countryLoading}
                error={countryError}
              />
            </div>

            <div className="peak-stat-item">
              <h3>Most Active State in 2013</h3>
              <p>
                Within the United States, California led with the most reports
                during the peak year. Explore which states were hotspots.
              </p>
              <StaticChart
                data={stateData}
                loading={stateLoading}
                error={stateError}
                formatLabel={(label) => label.toUpperCase()}
              />
            </div>

            <div className="peak-stat-item">
              <h3>Top Shape Observed in 2013</h3>
              <p>
                Across thousands of sightings in 2013, simple lights dominated
                the reports. This chart shows which shapes were most commonly
                reported during the peak year.
              </p>
              <StaticChart
                data={shapeData}
                loading={shapeLoading}
                error={shapeError}
                formatLabel={(label) =>
                  label.charAt(0).toUpperCase() + label.slice(1).toLowerCase()
                }
              />
            </div>
          </div>
        </section>

        <section className="explore-section">
          <div className="section-heading">
            <h2>Investigate the Data</h2>
            <p>
              This lower section becomes fully interactive: filters, live map,
              shape and country charts, and responsive analytics.
            </p>
          </div>
          <div className="explore-placeholder">
            <ul>
              <li>
                <strong>Map visualization:</strong> pinpoint every sighting,
                explore clusters, click markers for snapshots.
              </li>
              <li>
                <strong>Shape &amp; country charts:</strong> see which types and
                locations dominate, compare years, and track changes.
              </li>
              <li>
                <strong>Dynamic filtering:</strong> adjust decade, region, or
                shape, and watch stats update instantly.
              </li>
            </ul>
            <p className="cta">
              Your curiosity shapes the story. Scroll down, apply filters, and
              see the patterns for yourself.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default NewApp;