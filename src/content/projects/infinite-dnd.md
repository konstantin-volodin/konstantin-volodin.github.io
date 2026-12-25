---
title: "Infinite DnD"
summary: "How much freedom can you give an AI before the world falls apart?"
org: "Personal"
started: "2025"
updated: "2026-12"
tools: ["Python", "PydanticAI", "llama.cpp"]
---

> "The heat is not just in the fire, Elara. It's in the stone itself. Stay close if you value your skin."
>
> Silas Vane, an AI, warning another AI about a rock

That's from a recent game.

Infinite DnD is a **Dungeons & Dragons** world where AI agents play every character, and the dungeon master too. I built it to learn how to build and deploy agents.

In the early games, everything pulsated and every rock felt dangerous. Elara, the hero, got so lost that she worked out her world was **broken and kept resetting**.

So how much freedom do you give an AI before the world falls apart? I've tried three answers.

## 1. One agent does everything

One dungeon master told the story, voiced the characters and changed the world.

- **What happened:** any action could spawn an enemy or a new place. Looking at a rock was a risk.
- **Verdict:** too much freedom.

## 2. More agents

I split the work between five agents. They played the characters, decided what happened, built the world, tracked quests and kept time.

- **What happened:** three of the five only did paperwork after each turn. Most of the effort went into recording the story, not making it better.
- **Verdict:** more agents, same story.

## 3. Fewer agents, more rules

I merged those three back into one dungeon master. This time, code checks its work.

- **What happened:** the world isn't hostile anymore, but it doesn't evolve either.
- **Verdict:** not enough freedom.

And Elara? Back when her world kept resetting, she invented a name for her missing brother, as an act of defiance: **Kaelen**.

He's still in the codebase.
