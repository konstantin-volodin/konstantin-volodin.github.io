---
title: "Temporary resident visa platform"
summary: "Machine learning that handles about 150,000 visa files a week. My redesigned model cut false approvals by 54%."
started: "2022-10"
org: "IRCC"
tools: ["PySpark", "Python", "AWS"]
outline:
  - name: "PySpark"
    does: "Turns raw application data into features the models can use."
  - name: "Models"
    does: "Sort files into more than 30 groups."
  - name: "AWS"
    does: "Runs it all in Docker containers."
  - name: "Officers"
    does: "Hundreds of them use the results."
---

I was lead engineer for the machine learning platform behind temporary resident visas, at Immigration, Refugees and Citizenship Canada.

<dl class="grid grid-cols-3 gap-4 border-y border-line py-6">
<div><dt class="text-sm text-muted">files a week</dt><dd class="font-display text-2xl font-semibold whitespace-nowrap">150K</dd></div>
<div><dt class="text-sm text-muted">false approvals</dt><dd class="font-display text-2xl font-semibold whitespace-nowrap">−54%</dd></div>
<div><dt class="text-sm text-muted">pipeline runtime</dt><dd class="font-display text-2xl font-semibold whitespace-nowrap">8h → 3h</dd></div>
</dl>

- I redesigned the model for high-risk files, which cut false approvals by more than half.
- I rebuilt the main PySpark pipeline, so it finishes in 3 hours instead of 8.
- I ran the whole path to production, from raw data to deployment on AWS.
