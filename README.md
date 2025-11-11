# 520-Project-Alexander-Fengchi


## Description
A web application for visualizing and analyzing UFO sightings data from around the world. The interactive dashboard provides both geographical and statistical views of UFO sightings, allowing users to fitler data.

## Project Goal
Build a full stack app with express API and react front-end.
Transform raw UFO data into visual display through applying react leaflet, chart.js.

## Setup
1. Clone the repo : [link]https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamalexfengchi/520-project-alexander-fengchi
2. From the project root: cd client
3. npm install
4. npm run build
5. cd ../server
6. npm install
7. Create a .env file 
```
ATLAS_URI='atlas_uri'
DB_NAME=ufo
COLLECTION_NAME=sightings
PORT='your_port'
```
8. node bin/www

## Attributions

###
- Primary Dataset [National UFO Reporting Center (NUFORC)](https://nuforc.org/)

- Frontend:
  - React Framework
  - [React-Leaflet]https://react-leaflet.js.org/
  - [Chart.js]https://www.chartjs.org/

- Backend
  - Node.js
  - Express
  - [MongoDB Aggregation Pipeline]https://www.mongodb.com/resources/products/capabilities/aggregation-pipeline
  - [MongoDB Atlas]https://www.mongodb.com/products/platform/atlas-database


## APP Screenshots
### Map
![map](screenshot_map.png)
![map1](screenshot_map1.png)
### Chart
![chart](screenshot_chart.png)