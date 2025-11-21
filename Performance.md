# Performance of UFO Sightings Explorer

## Introduction and Methodology
We used chrome to run Lighthouse in Incognito tabs. For the Lighthouse, the result varies a lot. We ran all the tests with mobile option, for Render, AWS, and localhost.  For [cachpoint webpage tests](https://portal.catchpoint.com/ui/Symphony/InstantTest/Webpage/), we used newer IOS devices with several different connections from North America, 4G 170ms RTT.

## Baseline Performance

- The lighthouse performance is the best on AWS (77 - 88) after running several tests with the same option, the result is similar on the Render deployment, and a lot worse on localhost (45 - 66 mostly and serveral times with over 70). 
- Mainly due to script script Evaluation, main threadwork on localhost, but this doen't seem to be an issue on deployments Lighthouse.
- One of the main performance issue from Lighthouse tests is unused Javascript.
- Render blocking css (from leaflet) is also one reason, but doen't seems to have as much impact as the previous ones.
- Another issue is Properly size images
- Serve images in next-gen formats.
- On the webpagetest, we have generally good results, we were still getting extrtenally referenced css file is blocking page rendering (from leaflet)
- Static files have inadequate cache settings (some are from our initial fetches, some are openstreetmap)
- Another huge performance issue that's not detected by the tools is our map performance. We have a large data set with more that 87k GEOjson points, althogh we're not going to load that many points for every options, we want to allow the option to see all the map data.

## Summary of Changes

### Map change to use Leaflet instead of React Leaflet for map, use [supercluster](https://github.com/mapbox/supercluster) instead of react-leaflet-markercluster
 
- Lead: Fengchi Gao
- [Link to New Map Components](https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamalexfengchi/520-project-alexander-fengchi/-/tree/staging/client/src/components/map?ref_type=heads)

- Huge performance improvement for map rendering. For our previous version rendering serveral thousands points is fine, but once there's more points it will be crashing the whole page, even the browser will tell us this page is slowing it down. Now the map can handle all 87k + points without issue (but it doesn't look as good as the previous version). This [article](https://andrejgajdos.com/leaflet-developer-guide-to-high-performance-map-visualizations-in-react/) was very helpful. This doesn't make any change to the tools scores, the tools aren't loading more points to test our map.

### Improve caching for Express API by adding cache headers.

- Lead: Fengchi Gao
- [link to code](https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamalexfengchi/520-project-alexander-fengchi/-/blob/6ac343dd49e3f7d70659c9873ea55ae08e57060f/server/utils/cacheControl.js)

- Adding cache headers so requests are cached based on the headers.

- Before change
- ![before_screenshots](/screenshots/cache_before.png)

- After change
- ![after_screenshots](/screenshots/cache_after.png)

### Reduce Unused JavaScript

- Lead: Alexander Roxas
- Link: [App.jsx lazy loading implementation](https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamalexfengchi/520-project-alexander-fengchi/-/blob/main/client/src/App.jsx#L1-L6) and [package.json changes](https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamalexfengchi/520-project-alexander-fengchi/-/blob/main/client/package.json)

**What was done:** 
1. Removed unused npm packages that were being bundled but never executed:
   - `react-leaflet` - Not used since we switched to direct Leaflet API
   - `react-leaflet-markercluster` - Not used after implementing Supercluster
   - `leaflet.markercluster` - Not used after removing MarkerClusters component

2. Implemented code splitting using [React.lazy()](https://react.dev/reference/react/lazy) and [Suspense](https://react.dev/reference/react/Suspense) to defer loading of heavy components until they are needed:
   - `StaticMap` - Contains Leaflet library (~200KB+)
   - `StaticChart` - Contains Chart.js library (~200KB+)
   - `InteractiveArea` - Contains SightingsMap and other interactive components

**Impact:** Reduced unused JavaScript by removing unused dependencies and deferring heavy library loading. Chart.js and Leaflet libraries are now loaded on-demand rather than in the initial bundle, reducing the amount of JavaScript that needs to be parsed and executed during initial page load.

- Before change
- ![before_screenshots](/screenshots/unused_js_before.png)

- After change
- ![after_screenshots](/screenshots/unused_js_after.png)

### Reduce Enormous Network Payloads

- Lead: Alexander Roxas
- Link: [Server compression and GeoJSON optimization](https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamalexfengchi/520-project-alexander-fengchi/-/blob/main/server/app.mjs) and [GeoJSON endpoint optimization](https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamalexfengchi/520-project-alexander-fengchi/-/blob/main/server/routers/sighting.js#L220-L260)

**What was done:** 
The baseline showed a total network payload of 5,690 KiB, with the GeoJSON file for 2013 sightings being 5,343.7 KiB (over 5MB). Following the [Lighthouse guidance on avoiding enormous network payloads](https://developer.chrome.com/docs/lighthouse/performance/total-byte-weight/), we implemented:

1. **Added gzip compression** - Installed and configured `compression` middleware in Express to compress all API responses, which typically reduces JSON payloads by 70-90%

2. **Reduced coordinate precision** - Rounded GeoJSON coordinates to 6 decimal places (~10cm accuracy) instead of full precision, significantly reducing the payload size

3. **Minimal mode for static map** - Added a `minimal=true` query parameter that returns only coordinates and IDs for the static map, removing unnecessary properties like `comments`, `date`, `city`, `state`, `country`, `shape`, etc. This reduces the GeoJSON payload from ~5MB to a much smaller size

4. **Updated client** - Modified StaticMap to request minimal GeoJSON data using the new parameter

**Impact:** Significantly reduced the network payload size. The GeoJSON file that was 5,343.7 KiB is now much smaller with compression and minimal mode. This addresses the "Avoid enormous network payloads" Lighthouse diagnostic and reduces data costs for users, especially on mobile connections.

- Before change
- ![before_screenshots](/screenshots/enormous_payloads_before.png)

- After change
- ![after_screenshots](/screenshots/enormous_payloads_after.png)

### Improve image format and size
- ![image_size_format](/screenshots/image_performance.png)
- Use webp instead of png for our map markers
- Compress the image, reduce both image resolution and size
- After the improvement the ufo.webp became only 1.15 KB and fixes the issue.

## Conclusion
The map change has the greatest and the most direct impact on the performance. Additionally, reducing the network payload greatly increased the performance by significantly decreasing the amount of data that needs to be transferred and parsed. The combination of gzip compression, coordinate precision reduction, and minimal GeoJSON mode reduced the payload from over 5MB to a much smaller size, resulting in faster page loads and better user experience, especially on mobile connections.