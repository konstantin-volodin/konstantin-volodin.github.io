---
title: "Simulator parts forecasting"
summary: "Forecasts for thousands of flight simulator parts — so nothing runs out, and nothing collects dust."
started: "2022"
org: "McGill × CAE"
tools: ["Python", "StatsForecast", "Power BI"]
---

CAE builds **flight simulators**, and that takes thousands of parts. Order too few and you run out. Order too many and they collect dust.

For our McGill capstone, my job was the modelling: forecast how many of each part they'd need, and when to order more.

Here's how it works for one part:

<figure class="my-8 grid grid-cols-3 gap-x-7 text-center text-xs leading-normal text-muted">
<div><svg viewBox="0 0 162 56" class="w-full" aria-hidden="true"><path d="M52 16H84Q100 16 100 32V52" class="fill-none stroke-accent/30" stroke-width="20"/><path d="M52 6H84Q110 6 110 32V52M52 26H84Q90 26 90 32V52" class="fill-none stroke-accent" stroke-width="1.5"/><rect x="46" y="3" width="8" height="26" rx="2" class="fill-accent"/><rect x="87" y="46" width="26" height="8" rx="2" class="fill-accent"/></svg><p class="mt-4"><strong class="mb-1 block font-display text-base text-content">The elbow</strong>A pipe that turns 90 degrees.</p></div>
<div><svg viewBox="0 0 162 56" class="w-full" aria-hidden="true"><rect x="28" y="34" width="34" height="19" rx="3" class="fill-muted/40"/><rect x="64" y="22" width="34" height="31" rx="3" class="fill-accent"/><rect x="100" y="40" width="34" height="13" rx="3" class="fill-muted/40"/><path d="M81 2l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" class="fill-accent"/><text x="81" y="43" font-size="14" font-weight="600" text-anchor="middle" class="fill-canvas">1</text><text x="45" y="49" font-size="13" font-weight="600" text-anchor="middle" class="fill-content">2</text><text x="117" y="51" font-size="11" font-weight="600" text-anchor="middle" class="fill-content">3</text></svg><p class="mt-4"><strong class="mb-1 block font-display text-base text-content">The auditions</strong>Models compete to predict it.</p></div>
<div><svg viewBox="0 0 162 56" class="w-full" aria-hidden="true"><path d="M4 38H158" class="stroke-muted" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M4 10L40 44V8L82 45V12L118 43V7L158 41" class="fill-none stroke-accent" stroke-width="2.5" stroke-linejoin="round"/></svg><p class="mt-4"><strong class="mb-1 block font-display text-base text-content">The dotted line</strong>Time to buy more elbows.</p></div>
</figure>

Some models look for trends and seasons. Others get hints, like how many people are flying and how the economy is doing. The one with the best predictions **gets the job**.

Its forecast then decides when to order more elbows, and how many to keep just in case.

Then the other important parts get their own auditions. Even the ones nobody needs for months: they have their own special models.

The drawings are made up. The real numbers belong to CAE.
