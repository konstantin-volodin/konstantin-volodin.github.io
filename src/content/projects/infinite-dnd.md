---
title: "Infinite DnD"
summary: "How much freedom can you give an AI before the world falls apart?"
org: "Personal"
started: "2025-11"
updated: "2026-12"
tools: ["Python", "PydanticAI", "llama.cpp"]
---

> "The heat is not just in the fire, Elara. It's in the stone itself. Stay close if you value your skin."
>
> Silas Vane, an AI, warning another AI about a rock

That's from a recent game. It used to be much worse.

Infinite DnD is a **Dungeons & Dragons** world where AI agents play every character, and the dungeon master too. I built it to learn how to build and deploy agents.

In the early games, everything pulsated and every rock felt dangerous. Elara, the hero, got so lost that she worked out her world was **broken and kept resetting**.

As an act of defiance, she invented a name for her missing brother: **Kaelen**. It made its way into the codebase, and it's still there.

So how much freedom do you give an AI before the world falls apart? I've tried three answers.

## 1. One agent does everything

One dungeon master told the story, voiced the characters and changed the world.

- **What went wrong:** any action could spawn an enemy or a new place. Looking at a rock was a risk.
- **Verdict:** too much freedom.

## 2. More agents

I split the work between five agents. They played the characters, decided what happened, built the world, tracked quests and kept time.

- **What went wrong:** three of the five only did paperwork after each turn. Most of the effort went into recording the story, not making it better.
- **Verdict:** more agents, same story.

## 3. Fewer agents, more rules

I merged those three back into one dungeon master. This time, code checks its work.

Here's a real turn. Brenna has just found a scroll that names a smuggler captain.

<ol class="turn">
  <li class="ai"><strong>Character</strong><p>“Take the crew manifest scroll and pocket it as proof.”</p></li>
  <li class="code"><strong>Dice</strong><p><b class="die">4</b> She fails.</p></li>
  <li class="ai"><strong>Resolver</strong><p>The scroll slips and tears. It’s ruined.</p></li>
  <li class="ai"><strong>Dungeon master</strong><p><s>The captain appears on the dock.</s></p><p><s>The quest moves forward.</s></p></li>
  <li class="code"><strong>Rules</strong><p>No. The captain is only a name on a scroll.</p><p>No. She failed.</p></li>
</ol>

- **What got better:** the world isn't hostile anymore.
- **What went wrong:** now it doesn't evolve.

## Is it fun yet?

Not really. The AI explores forever, or gets stuck in conversations like this one:

> "It owes form, not homage. But what price for that silence?"
>
> "The price is form maintained against the melt."
>
> Elara and Silas, who went on like this for seven turns

It doesn't like to invent crazy new things that still fit the story. It still doesn't feel like a campaign run by a human.

## What I took away

I was so worried about the AI breaking the world that I turned my dungeon master into a **bookkeeper**. Its instructions even say so: "you never invent beyond what the events actually say."

- **Rules stop bad ideas. They don't create good ones.** Checking the AI's work made the world stable, but not interesting.
- **More agents don't make a better story.** I merged three into one and the game still worked. An agent should earn its place by making a decision that matters.
- **Someone has to run the game.** Left alone, the characters explore and chat forever.
- **Trim often.** AI projects bloat quickly, and a bloated one hallucinates and gets stuck.

So next, the dungeon master gets its job back: real power to invent, but on a budget.
