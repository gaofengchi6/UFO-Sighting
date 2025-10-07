# Project Proposal

## Title
Mapping UFO Sightings Around the World

## Team Members
Alexander Roxas  
Fengchi Gao

## Data
We will use the NUFORC UFO Sightings dataset available on Kaggle:  
https://www.kaggle.com/datasets/NUFORC/ufo-sightings/data

The dataset contains more than 80,000 UFO sighting reports collected by the National UFO Reporting Center (NUFORC). Each record includes the following fields:
- Date and time of sighting  
- City, state, country  
- Latitude and longitude  
- UFO shape (e.g., disk, light, triangle)  
- Duration  
- Summary or description of the event  

We will use this text-based dataset to display patterns in UFO sightings across different geographic locations.

---

## API
We will build our own REST API that processes and serves data to the front end. All endpoints will return JSON.

| Endpoint | Method | Description | Example |
|-----------|--------|--------------|----------|
| `/sightings` | GET | Returns a list of UFO reports filtered by year, shape, or region | `/sightings?year=2015&shape=triangle&country=us` |
| `/stats/region-count` | GET | Returns total sightings per country or state | `/stats/region-count?year_start=2000&year_end=2020` |
| `/stats/shape-distribution` | GET | Returns a breakdown of sightings by UFO shape | `/stats/shape-distribution?country=ca` |

---

## Visualizations
- **Interactive world map:** Each marker represents a sighting. The color or size will indicate duration or shape. Hovering will show location and date.  
- **Bar chart:** Number of sightings per country or state.  
- **Year slider:** Filter sightings by time range to animate the map.  

---

## Views
[Wireframes Image](Wireframes.png)
Map View:
- Loads sightings as markers or clusters
- Click marker -> show popup or sidebar with sighting info
- Popup -> Sighting date/time, location, shape, duration, shortened desctiption.
- Filters on the sidebar on the left (date range, country, shape)
- Bottom bar: quick stats

Analytics View:
- Analytics Dashboard
- Same filter as map view
- Summary Cards displaying Total sighting, Peak year, Top shape(of UFO), duration depending on the filer.
- Charts of Sighting, display per Year by default, click on buttons to display Sighting by Shape, Country chart.
---

## Functionality
- Filter sightings by year range, region, and shape  
- Interactive map with hover tooltips  
- Charts showing shape and region summaries  
- Responsive layout for all screen sizes  
- Two views displaying Map and Charts.

---

## Features and Priorities
- **Interactive Map:** TODO: Before submission: find a way for an interactive map to display, a js library like leaflet: https://leafletjs.com/
- **Filtering:** Filter by year range, region, and UFO shape.  
- **Tooltips:** Hover to view sighting details (city, date, shape, duration).  
- **Shape Distribution Chart:** Show what types of UFOs are most common.  
- **Regional Summary Chart:** Rank countries or states by number of sightings.  
- **Responsive Design:** Ensure the layout adapts for desktop and mobile users.  
- **API Integration:** Build custom REST endpoints to serve processed data.  
- **Core Priority:** Make the map and basic filters functional first.  
- **Secondary Priority:** Add charts, animations, and polish after core visuals are stable.

---

## Dependencies
- **Leaflet.js** - for interactive world map visualization
- **Chart.js** - for analytics view chart display