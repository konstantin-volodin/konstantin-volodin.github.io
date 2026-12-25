---
title: "Infinite DnD"
summary: "LLM agents playing through tabletop campaigns on their own."
org: "Personal"
started: "2025-11"
tools: ["Python", "PydanticAI", "llama.cpp"]
outline:
  - name: "Characters"
    does: "AI agents. Each one decides what to do."
  - name: "Dice"
    does: "Code. Decides if it works."
  - name: "Resolver"
    does: "An AI agent. Says what happened."
  - name: "Dungeon master"
    does: "An AI agent. Changes the world and moves the story."
  - name: "Rules"
    does: "Code. Throws out anything that makes no sense."
---

> "The heat is not just in the fire, Elara. It's in the stone itself. Stay close if you value your skin."
>
> Silas Vane, an AI, warning another AI about a rock

Infinite DnD is a **Dungeons & Dragons** world where AI agents play every character, and the dungeon master too. I built it to learn how to build and deploy agents.

**It plays by itself, and the world holds together.** Here's a real turn. Brenna has just found a scroll that names a smuggler captain.

<ol class="turn">
  <li class="ai"><strong>Character</strong><p>“Take the crew manifest scroll and pocket it as proof.”</p></li>
  <li class="code"><strong>Dice</strong><p><b class="die">4</b> She fails.</p></li>
  <li class="ai"><strong>Resolver</strong><p>The scroll slips and tears. It’s ruined.</p></li>
  <li class="ai"><strong>Dungeon master</strong><p><s>The captain appears on the dock.</s></p><p><s>The quest moves forward.</s></p></li>
  <li class="code"><strong>Rules</strong><p>No. The captain is only a name on a scroll.</p><p>No. She failed.</p></li>
</ol>

## It used to be worse

- One agent did everything. Looking at a rock could spawn an enemy.
- Then I had five agents. Three of them only did paperwork.
- Elara, the hero, got so lost that she worked out her world was **broken and kept resetting**. She invented a name for her missing brother, Kaelen. He's still in the codebase.

## Is it fun yet?

Not really.

> "It owes form, not homage. But what price for that silence?"
>
> "The price is form maintained against the melt."
>
> Elara and Silas, who went on like this for seven turns

I was so worried about the AI breaking the world that I turned my dungeon master into a **bookkeeper**. Next, it gets its job back.
