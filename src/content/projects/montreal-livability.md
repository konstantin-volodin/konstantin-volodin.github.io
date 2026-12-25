---
title: "Montreal livability"
summary: "A Dagster pipeline that scored all 512,288 addresses in Montreal. One of them hired me."
org: "Personal"
started: "2026-05"
tools: ["Dagster", "H3", "S3", "Folium"]
outline:
  - name: "Open data"
    does: "City of Montreal, OpenStreetMap, STM"
  - name: "H3"
    does: "One grid of small hexagons"
  - name: "Score"
    does: "0 to 100, by distance"
  - name: "S3 + Folium"
    does: "The map"
site: "https://montreal-livability.s3.ca-central-1.amazonaws.com/gold/livability_map.html"
image: "./montreal-livability.png"
imageAlt: "Map of livability scores across the island of Montreal, greenest around the Plateau and downtown"
repo: "https://github.com/konstantin-volodin/montreal-livability"
---

I wanted to learn Dagster. So I scored **every address in Montreal** by how close it is to groceries, schools, health care, parks, transit, and bike paths.

**Le Plateau wins**, with 92.5 out of 100. If you only care about some of those, pick them and the map scores the city again.

But the **best spot in the city** isn't in Le Plateau. It's one small hexagon in Côte-des-Neiges–NDG, with 99.1.

I did learn Dagster.
