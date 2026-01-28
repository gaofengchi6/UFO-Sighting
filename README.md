# 520-Project-Alexander-Fengchi


## Description
A web application for visualizing and analyzing UFO sightings data from around the world. The interactive dashboard provides both geographical and statistical views of UFO sightings, allowing users to fitler data.

## Project Goal
Build a full stack app with express API and react front-end.
Transform raw UFO data into visual display through applying react leaflet, leaflet, supercluster, chart.js.

## Setup
1. Clone the repo : https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamalexfengchi/520-project-alexander-fengchi.git
2. Create a .env file that in the project folder
```
ATLAS_URI='atlas_uri'
DB_NAME=ufo
COLLECTION_NAME=sightings
PORT='your_port'
```
3. cd client
3. npm install
4. npm run build
5. cd ../server
6. npm install (to populate a db, run ```node importUFOData.mjs```)
7. node bin/www

## Attributions

### Data Source
- Primary Dataset: [National UFO Reporting Center (NUFORC) Databank](https://nuforc.org/databank/)

### Frontend
- React Framework
- [React-Leaflet](https://react-leaflet.js.org/)
- [Chart.js](https://www.chartjs.org/)
- [Leafletjs](https://leafletjs.com/)
- [supercluster](https://github.com/mapbox/supercluster)

### Backend
- Node.js
- Express
- [MongoDB Aggregation Pipeline](https://www.mongodb.com/resources/products/capabilities/aggregation-pipeline)
- [MongoDB Atlas](https://www.mongodb.com/products/platform/atlas-database)

### Deployments
[Render](https://five20-project-alexander-fengchi.onrender.com/)
[AWS](http://3.96.206.113/)

### Developers
- Alexander Roxas
- Fengchi Gao


## APP Screenshots
### SwaggerUi
![swagger](screenshots/screenshot_swagger.png)

### Final Static Map
![static_map](screenshots/static_map.png)
### Final Static Charts
![static_charts](screenshots/static_charts.png)
### Interactive Map
![interactive_map](screenshots/Interactive_map.png)
### Interactive Components
![interactive_components](screenshots/interactive.png)
