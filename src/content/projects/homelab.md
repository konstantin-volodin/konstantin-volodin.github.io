---
title: "Homelab"
summary: "Self-hosted services on Docker Compose, managed as code."
org: "Personal"
started: "2026-03"
hue: 265
tools: ["Docker Compose", "Caddy", "Authelia", "Tailscale"]
repo: "https://github.com/konstantin-volodin/infrastructure"
---

My homelab runs self-hosted services for media, recipes, photos and books. Everything is a Docker Compose stack, kept as code in one public repository.

Caddy handles the reverse proxy and internal certificates, Authelia provides single sign-on, and Tailscale connects the machines over a private network.
