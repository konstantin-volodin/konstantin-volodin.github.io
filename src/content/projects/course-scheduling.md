---
title: "University course scheduling"
summary: "Who teaches what, when, and in which room? A model that builds a full university timetable."
started: "2019-05"
updated: "2026-12"
org: "uOttawa"
tools: ["Python", "Gurobi", "Django", "React"]
repo: "https://github.com/konstantin-volodin/university-course-scheduling"
image: "./course-scheduling.png"
imageAlt: "The model formulation beside the scheduling portal and its results"
---

A university timetable is a puzzle: who teaches what, when, and in which room.

I led a group of students building a model that solves it for the University of Ottawa's Telfer School of Management, with a web app to run it and compare results.

**Telfer never used it.** Here's how it works anyway.

## The puzzle

The 2020 timetable has 426 class sections to place, with 104 professors, 32 time slots and 6 rooms. Even after removing everything impossible, there are **826,560 ways** to match a professor, a section, a time and a room.

Then come the rules. A few of them:

- Nobody can be in two places at once, including when time slots only partly overlap.
- A room has to fit the class, and be at least 80% full.
- Three-hour classes with more than 75 students can only run at night.
- Some courses must never overlap.

## What matters most

Not everyone can get what they want, so the model works in order. Each step locks in its result before the next one starts.

1. Give every professor the right number of classes.
2. Avoid clashes, and find a time for every section.
3. Fill the school's own rooms before looking elsewhere.
4. Give professors the courses and times they prefer.

A favourite time slot can never cause a clash.

## Does it work?

I cleaned up the model in 2026 and ran it on my desktop with a free solver. It took about six minutes.

- **Every section got a time**, with no clashes, and every professor got the right number of classes.
- **145 sections went to part-timers**, because no professor was assigned to them.
- **247 sections didn't get one of the 6 rooms.** I stopped that step after two minutes, so there may be a better answer.
