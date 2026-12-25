---
title: "Homelab"
summary: "My own cloud for photos, recipes and books. It works until I use the microwave."
org: "Personal"
started: "2026-03"
updated: "2026-12"
tools: ["Docker Compose", "Caddy", "Authelia", "Tailscale"]
repo: "https://github.com/konstantin-volodin/infrastructure"
---

Google kept telling me I was running out of storage, because of my photos. So I started hosting them myself.

**It's offline right now.** When the server and my microwave run at the same time, the breaker trips. To bring the server back, I have to plug in a keyboard and a monitor. That's annoying, so I haven't.

## What it runs

When it has power, a small Lenovo desktop with 8 GB of memory runs:

- **Immich** for photos, the reason it exists
- **Mealie** for recipes
- **Kavita** for books
- **Jellyfin** for video
- **Actual Budget** for money

## How it fits together

Every service is a Docker Compose stack, and all the setup is in one public repository.

Caddy gives each service its own address, Authelia handles logins, and Tailscale lets me connect from anywhere without opening the server to the internet. Every night at 4 am, it updates itself and restarts only what changed.

## What else broke

- **A router change knocked it offline.** I had hardcoded its network address. Now it asks the router for one.
- **It kept logging me out.** Logins were lost at every restart, and expired after five idle minutes. Now they're saved, and last a week.
- **Deleting files stopped working.** Everything else looked fine, because the apps could read the folders but not change them. Now it sets the right owner at every start.

All three are fixed in code. The microwave isn't.
