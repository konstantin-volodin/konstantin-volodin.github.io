---
title: "University course scheduling"
summary: "A solver that turns a month of timetable planning into minutes. I built it three times."
started: "2019-05"
org: "uOttawa"
tools: ["Python", "HiGHS", "Gurobi", "Django", "React"]
outline:
  - name: "One year of classes"
    does: "426 sections, 104 professors, 32 time slots and 6 rooms."
  - name: "Rules"
    does: "Nobody in two places at once. No tiny classes in huge rooms. No large three-hour classes before the evening."
  - name: "HiGHS"
    does: "A free solver. It picks from 826,560 possible combinations."
  - name: "Timetable"
    does: "The whole year, on one web page."
repo: "https://github.com/konstantin-volodin/university-course-scheduling"
image: "./course-scheduling.png"
imageAlt: "The model formulation beside the scheduling portal and its results"
---

Planning a year of university classes is a huge puzzle. I led a group of students building a solver for it.

**It works.**

- It places 426 class sections, with no clashes.
- It gives every professor the right number of classes.
- It takes 20 minutes. By hand, it was about a month of work.

## There's just one problem

It never got used.

So I built it again, with a website. It never got used.

So I built it again, smaller and faster.

<figure>
<svg viewBox="0 0 400 186" role="img" aria-label="Three attempts: a solver, a solver with a website, and a solver without the website. None was used.">
<g class="fill-content" font-size="14" text-anchor="middle"><rect class="fill-accent" opacity=".18" x="4" y="34" width="120" height="112" rx="8"/><text x="64" y="22" class="fill-muted" font-size="13">attempt 1</text><text x="64" y="64">solver</text><text x="64" y="176" font-weight="600">not used</text><rect class="fill-accent" opacity=".18" x="140" y="34" width="120" height="112" rx="8"/><text x="200" y="22" class="fill-muted" font-size="13">attempt 2</text><text x="200" y="64">solver</text><text x="200" y="88">+ website</text><text x="200" y="112">+ database</text><text x="200" y="176" font-weight="600">not used</text><rect class="fill-accent" opacity=".18" x="276" y="34" width="120" height="112" rx="8"/><text x="336" y="22" class="fill-muted" font-size="13">attempt 3</text><text x="336" y="64">solver</text><text x="336" y="88">− website</text><text x="336" y="112">− database</text><text x="336" y="176" font-weight="600">not used</text></g>
</svg>
</figure>

What blocked it was administrative. Each time, I improved the engineering. The engineering was never the problem.
