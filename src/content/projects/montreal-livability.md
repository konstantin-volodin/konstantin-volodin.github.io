---
title: "Montreal livability"
summary: "A Dagster pipeline that scored all 512,288 addresses in Montreal."
org: "Personal"
started: "2026-05"
tools: ["Dagster", "H3", "S3", "Folium"]
outline:
  - name: "Open data"
    does: "Addresses, parks and bike paths from the city. Shops, schools and clinics from OpenStreetMap. Transit stops from the STM."
  - name: "H3"
    does: "Puts it all on one grid of small hexagons."
  - name: "Score"
    does: "Distance from each address to the nearest of each, turned into 0 to 100."
  - name: "S3 + Folium"
    does: "Stores the scores and draws the map."
site: "https://montreal-livability.s3.ca-central-1.amazonaws.com/gold/livability_map.html"
image: "./montreal-livability.png"
imageAlt: "Map of livability scores across the island of Montreal, darkest around the Plateau and downtown"
repo: "https://github.com/konstantin-volodin/montreal-livability"
---

I wanted to learn Dagster. So I scored **every address in Montreal** by how close it is to the things you need. Darker is closer.

**Le Plateau wins**, with 92.5 out of 100.

## What works

- It scores 512,288 addresses without measuring all 13 billion distances. It looks outward from each home and stops at the first thing it finds.
- When the data changes, it only redoes the parts that need it.
- You choose what matters to you, and the map scores the city again.

## What doesn't

Pointe-Claire scores **0 for parks**. OpenStreetMap lists 59.

<figure>

![Map of park scores. They drop to almost nothing inside the outlined cities.](./montreal-livability-parks.png)

<figcaption>Park scores. The red outlines are cities that aren't part of Montreal.</figcaption>
</figure>

The city's park data stops at the city limits. My pipeline does check that every score is between 0 and 100. Zero is between 0 and 100.

I did learn Dagster.
