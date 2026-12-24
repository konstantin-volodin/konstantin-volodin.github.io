---
title: "Montreal livability"
summary: "A pipeline that scores how livable every address in Montreal is, with an interactive map."
org: "Personal"
started: "2026-05"
hue: 155
tools: ["Dagster", "H3", "S3", "Folium"]
site: "https://montreal-livability.s3.ca-central-1.amazonaws.com/gold/livability_map.html"
image: "../../assets/images/montreal-livability.jpg"
imageAlt: "The livability report: 512,288 addresses scored across 34 municipalities"
repo: "https://github.com/konstantin-volodin/montreal-livability"
---

This Dagster pipeline computes a livability score for every address in Montreal and publishes the result as an interactive map.

It combines the city's open data on addresses, parks and bike paths with points of interest from OpenStreetMap and transit data from the STM. H3, a hexagonal grid, makes the distance calculations practical at that scale.
