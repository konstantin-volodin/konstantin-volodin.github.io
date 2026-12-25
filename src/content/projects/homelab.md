---
title: "Homelab"
summary: "My own cloud for photos, recipes, and books. It works until I use the microwave."
org: "Personal"
started: "2026-03"
tools: []
repo: "https://github.com/konstantin-volodin/infrastructure"
---

Google yelled at me about my storage. It was all photos. So I built my own cloud.

<figure class="stack">
<ul><li><strong>My devices</strong>phone, laptop</li></ul>
<p>Tailscale</p>
<div>
<ul><li><strong>Caddy</strong>HTTPS</li><li><strong>Authelia</strong>login</li><li><strong>Pi-hole</strong>DNS</li></ul>
<ul><li><strong>Homepage</strong>start page</li><li><strong>Mealie</strong>recipes</li><li><strong>Actual</strong>budget</li></ul>
<ul><li><strong>Immich</strong>photos</li><li><strong>Jellyfin</strong>shows, movies</li><li><strong>Kavita</strong>books</li></ul>
<ul><li><strong>Media folder</strong>one disk</li></ul>
</div>
<figcaption>One small server, running Docker Compose</figcaption>
</figure>

I can reach it from anywhere, and it updates itself every night.

## The catch

It shares a breaker with my **microwave**. When both run, the breaker trips, and I need a keyboard and a monitor to bring the server back.

It's offline right now.
