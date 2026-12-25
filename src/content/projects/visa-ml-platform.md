---
title: "Temporary resident visa platform"
summary: "An app that sorts applications to visit Canada. About 150,000 files a week."
started: "2023"
org: "IRCC"
tools: ["PySpark", "SQL", "Python", "Docker", "AWS"]
---

Most people need a visa to visit Canada. This is the system that sorts their applications: simple ones move faster, and complicated ones get a closer look.

It can say someone is eligible. **It can never say no.** Only an officer can do that.

I spent nearly three years on it. It used to run in SPSS, by hand.

<ol class="outline-steps list-none pl-0 [&_li]:pb-8 [&_li]:before:top-2.5 [&_strong]:font-display [&_strong]:text-2xl [&_p]:text-base">
<li><strong>SPSS</strong><p>Someone had to press the buttons.</p></li>
<li><strong>Python</strong><p>24 hours in notebooks, if nothing crashed. Things crashed.</p></li>
<li><strong>AWS</strong><p>It runs itself, twice a week.</p></li>
<li><strong>8 hours</strong><p>Better. Still a whole workday.</p></li>
<li><strong>3 hours</strong><p>Simpler code that stopped doing the same work twice.</p></li>
</ol>

It kept growing the whole time: more groups of applicants, a module for the **World Cup**, a connection to a separate model, a redesigned model for high-risk files, and a dashboard along the way.

Nobody presses the buttons anymore.
