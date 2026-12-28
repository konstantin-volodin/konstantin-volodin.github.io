---
title: "University course scheduling"
summary: "A solver that turns a month of timetable planning into minutes. It took me three tries."
started: "2019"
org: "uOttawa"
tools: ["Python", "HiGHS", "Gurobi", "Django", "React"]
outline:
  - name: "One year of classes"
    does: "426 sections, 104 professors"
  - name: "Rules"
    does: "No clashes, fair workloads, rooms that fit"
  - name: "HiGHS"
    does: "826,560 combinations to pick from"
  - name: "Timetable"
    does: "One web page"
repo: "https://github.com/konstantin-volodin/university-course-scheduling"
image: "./course-scheduling.png"
imageAlt: "The solved fall timetable: 426 sections, 104 professors, none unscheduled"
---

Planning a year of university classes is a huge puzzle: every class needs a professor, a room, a timeslot, and nothing can clash. It tries to build a schedule professors would love.

## First try: the solver

I spent a few sleepless weeks in the summer of 2019 teaching a computer to solve it. It worked. A year of classes, **in hours**.

But it was hard to put the numbers in, and hard to understand what came out. It also needed Gurobi, a very expensive solver.

## Second try: the app

So I built a website around it, to make it easy for people to use. That's how I learned that **deploying things is hard**.

## Third try: delete the app

A few text files replaced the entire website. A free solver replaced the expensive one.

Now anyone can copy it, change the numbers, and solve it in minutes. **It is done.** Mostly.
