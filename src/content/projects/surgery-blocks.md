---
title: "Surgery block scheduling"
summary: "Scheduling operating rooms and recovery beds to help clear the Covid-19 surgery backlog."
started: "2020"
org: "Ottawa Hospital Research Institute"
tools: ["Java", "Gurobi", "Vue"]
---

In the summer of 2020, Covid-19 paused elective surgeries and left The Ottawa Hospital with a **backlog**.

My job was to help schedule a month of operating rooms at a time, across **12 specialties** and multiple campuses.

The catch: a surgery doesn't end when the room clears.

<figure class="my-8 grid grid-cols-3 gap-x-7 text-center text-xs leading-normal text-muted">
<div><svg viewBox="0 0 162 56" class="w-full" aria-hidden="true"><rect x="13" y="4" width="24" height="13" rx="3" class="fill-accent"/><rect x="41" y="4" width="24" height="13" rx="3" class="fill-accent/40"/><rect x="69" y="4" width="24" height="13" rx="3" class="fill-accent"/><rect x="97" y="4" width="24" height="13" rx="3" class="fill-muted/35"/><rect x="125" y="4" width="24" height="13" rx="3" class="fill-accent/40"/><rect x="13" y="21" width="24" height="13" rx="3" class="fill-muted/35"/><rect x="41" y="21" width="24" height="13" rx="3" class="fill-accent"/><rect x="69" y="21" width="24" height="13" rx="3" class="fill-accent/40"/><rect x="97" y="21" width="24" height="13" rx="3" class="fill-accent"/><rect x="125" y="21" width="24" height="13" rx="3" class="fill-muted/35"/><rect x="13" y="38" width="24" height="13" rx="3" class="fill-accent/40"/><rect x="41" y="38" width="24" height="13" rx="3" class="fill-muted/35"/><rect x="69" y="38" width="24" height="13" rx="3" class="fill-muted/35"/><rect x="97" y="38" width="24" height="13" rx="3" class="fill-accent/40"/><rect x="125" y="38" width="24" height="13" rx="3" class="fill-accent"/></svg><p class="mt-4"><strong class="mb-1 block font-display text-base text-content">The blocks</strong>One specialty gets a room for the day.</p></div>
<div><svg viewBox="0 0 162 56" class="w-full" aria-hidden="true"><path d="M12 52V40a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V52zM36 52V32a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V52zM60 52V26a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V52zM132 52V42a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V52z" class="fill-muted/40"/><rect x="84" y="24" width="18" height="28" class="fill-muted/40"/><rect x="108" y="24" width="18" height="28" class="fill-muted/40"/><path d="M84 24V8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v16zM108 24V15a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9z" class="fill-content/75"/><path d="M4 24H158" class="stroke-muted" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M4 52H158" class="stroke-line" stroke-width="2"/></svg><p class="mt-4"><strong class="mb-1 block font-display text-base text-content">The bottleneck</strong>Too many surgeries Tuesday, no beds Thursday.</p></div>
<div><svg viewBox="0 0 162 56" class="w-full" aria-hidden="true"><path d="M12 52V29a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V52zM36 52V28a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V52zM60 52V27a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V52zM84 52V28a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V52zM108 52V29a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V52zM132 52V30a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V52z" class="fill-accent"/><path d="M4 24H158" class="stroke-muted" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M4 52H158" class="stroke-line" stroke-width="2"/></svg><p class="mt-4"><strong class="mb-1 block font-display text-base text-content">The schedule</strong>Spread out, right up to the bed limit.</p></div>
</figure>

Patients still need **recovery beds** for days afterwards. Our optimization model planned rooms and beds together, putting higher-priority patients first while keeping each specialty's share fair.

I wrapped the solver in a **web demo** so planners could tweak the limits and compare schedules.
