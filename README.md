# ETS2 Uzbekistan 1:1 Map

A mobile-friendly geographic-scale driving-simulator map project for Uzbekistan. The first development area is Samarkand city and Samarkand district.

## Current stage
- Interactive OpenStreetMap preview centered on Samarkand.
- WGS84 latitude/longitude readout.
- Mobile-friendly map page.

## Accuracy plan
The target is geographic 1:1 scale: real-world distances and road geometry are preserved using source coordinates. This does not mean every road surface defect or every building facade is already mapped. Those details require additional verified data and modelling.

## Planned pipeline
1. Obtain administrative boundaries and OSM road/building/water data for Samarkand city and district.
2. Validate the two administrative areas and clip source data.
3. Preserve WGS84 coordinates and convert to a local metric projection for 3D geometry.
4. Split the region into streamable map tiles.
5. Build the Three.js/Cesium rendering and mobile streaming system.

## Run
Open index.html through GitHub Pages or a local static web server.

## Data attribution
Map preview tiles and geographic data: © OpenStreetMap contributors, licensed under the Open Database License (ODbL). See https://www.openstreetmap.org/copyright.
