import { useState, useEffect } from 'react';
import './NewApp.css';
import { fetchSightingsGeoJSON, fetchRegionCount } from './services/api';
import StaticMap from './components/StaticMap';
import StaticCountryChart from './components/StaticCountryChart';

function NewApp() {
  // Static map data (2013 sightings) - will be passed to StaticMap component
  const [staticMapSightings, setStaticMapSightings] = useState([]);
  const [staticMapLoading, setStaticMapLoading] = useState(true);
  const [staticMapError, setStaticMapError] = useState(null);
  // Interactive map data (all sightings) - will be used in explore section
  const [interactiveMapSightings, setInteractiveMapSightings] = useState([]);
  const [interactiveMapLoading, setInteractiveMapLoading] = useState(true);
  const [interactiveMapError, setInteractiveMapError] = useState(null);
  // Country chart data - for static country bar chart
  const [countryData, setCountryData] = useState([]);
  const [countryLoading, setCountryLoading] = useState(true);
  const [countryError, setCountryError] = useState(null);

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

    loadStaticMapData();
    loadInteractiveMapData();
    loadCountryData();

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
              <h2>Global Snapshot</h2>
              <p>
                A static map will highlight aggregate activity and clusters across
                the world. This scene sets the stage before the interactive
                explorer kicks in.
              </p>
            </div>
            <StaticMap
              sightings={staticMapSightings}
              loading={staticMapLoading}
              error={staticMapError}
            />
          </section>
        </section>

        <section className="highlight-section">
          <h2>Most Active Country: United States</h2>
          <p>
            With more reports than anywhere else, the United States became the
            world&rsquo;s UFO hotspot. Population, geography, or culture could
            explain the trend—or maybe something stranger.
          </p>
          <StaticCountryChart
            countryData={countryData}
            loading={countryLoading}
            error={countryError}
          />
        </section>

        <section className="highlight-section">
          <h2>Top Shape Observed: Light</h2>
          <p>
            Across thousands of sightings, simple lights dominate the reports.
            This dedicated chart will show how shape popularity rises and falls
            over time without switching views.
          </p>
          <div className="chart-placeholder">
            <span>Shape distribution bar chart placeholder</span>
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