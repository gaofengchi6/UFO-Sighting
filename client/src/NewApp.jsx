import './NewApp.css';

function NewApp() {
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
            <div className="hero-map-placeholder">
              <span>Static world map placeholder</span>
            </div>
          </section>
        </section>

        <section className="highlight-section">
          <h2>Most Active Country: United States</h2>
          <p>
            With more reports than anywhere else, the United States became the
            world&rsquo;s UFO hotspot. Population, geography, or culture could
            explain the trend—or maybe something stranger.
          </p>
          <div className="chart-placeholder">
            <span>Top countries bar chart placeholder</span>
          </div>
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