---
title: "Homelab"
summary: "My own cloud for photos, recipes and books. It works until I use the microwave."
org: "Personal"
started: "2026-03"
tools: ["Docker Compose", "Caddy", "Authelia", "Tailscale"]
outline:
  - name: "My phone and laptop"
    does: "From anywhere, through Tailscale."
  - name: "Way in"
    does: "Pi-hole finds the server, Caddy is the front door, and Authelia checks who I am."
  - name: "Start page"
    does: "Homepage, with every app in one place."
  - name: "Apps"
    does: "Immich for photos, Mealie for recipes, Kavita for books, Jellyfin for video, Actual for the budget."
  - name: "One small Lenovo"
    does: "One disk, 8 GB of memory, and a breaker it shares with a microwave."
repo: "https://github.com/konstantin-volodin/infrastructure"
---

Google yelled at me about my storage. It was all photos. So I built my own cloud.

**It's offline right now.** Here's why:

<figure>
<svg viewBox="0 0 400 238" role="img" aria-label="A microwave and a server plugged into the same breaker, which has tripped.">
<g class="stroke-content" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
<rect x="20" y="40" width="130" height="76" rx="6"/><rect x="32" y="52" width="78" height="52" rx="3"/><path d="M122 60h16M122 74h16M122 88h16"/>
<rect x="282" y="40" width="66" height="76" rx="6"/><path d="M294 56h42M294 68h42"/>
<path d="M85 116v36q0 22 22 22h58M315 116v36q0 22-22 22h-58"/>
</g>
<circle class="fill-accent" cx="331" cy="101" r="5"/>
<rect class="fill-accent" x="165" y="136" width="70" height="76" rx="8"/>
<rect class="fill-canvas" x="188" y="146" width="24" height="56" rx="5"/><rect class="fill-content" x="191" y="174" width="18" height="25" rx="3"/>
<path class="stroke-accent" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M205 78l-14 20h18l-14 20"/>
<g class="fill-content" font-size="15" text-anchor="middle"><text x="85" y="28">microwave</text><text x="315" y="28">server</text><text x="200" y="230">breaker</text></g>
</svg>
</figure>

To bring it back, I have to connect a keyboard and a monitor. Which is annoying.

## Other ways it has broken

- I hardcoded its network address. Then the router changed.
- It logged me out after five idle minutes. Every time.
- I couldn't delete files. The apps could read them, but not touch them.

Those are fixed. The microwave isn't.
