---
title: "Three design systems that explain themselves"
kicker: "Broadsheet · Kinesis · Dictionary"
summary: "An editorial interface system, a scroll-driven motion language, and a shelf of portable components, each published as a page that demonstrates itself."
role: "Design and front-end engineering"
year: "2026"
tools: ["HTML", "CSS", "JavaScript", "design tokens"]
cover: "/work/design-systems/cover.jpg"
coverAlt: "Three overlapping screenshots: the Broadsheet front page on warm newsprint, the dark Kinesis field guide, and the oxblood cover of the Dictionary."
order: 3
links:
  - label: "Broadsheet"
    href: "/broadsheet/"
  - label: "Kinesis"
    href: "/kinesis/"
  - label: "Dictionary"
    href: "/dictionary/"
  - label: "Dictionary on GitHub"
    href: "https://github.com/maropark/dictionary"
---

I would rather show a design system working than describe it. Each of these is a live page where a component or a motion is demonstrated while it is named. All three are plain HTML, CSS and JavaScript with no framework and no build step.

## Kinesis: how it moves

<a href="/kinesis/"><img src="/work/design-systems/kinesis.jpg" alt="The Kinesis field guide: Most pages are read. This one is travelled." width="1200" height="750" loading="lazy" /></a>

Kinesis is a scroll-driven motion language. It treats scroll as a timeline, so the behaviour under scroll is the design. The page performs six techniques, each one while it is named, with a live telemetry readout in the corner.

## Broadsheet: what you see

<a href="/broadsheet/"><img src="/work/design-systems/broadsheet.jpg" alt="The Broadsheet front page, with a live wire ticker across the top and the masthead below." width="1200" height="750" loading="lazy" /></a>

Broadsheet is the editorial system built on that motion: a newspaper front page rebuilt for a market that never closes. It is warm newsprint by day and a terminal after hours, with exactly one accent color that travels to whatever has your attention. The page demonstrates nine components and six named motions, and it has a first-class reduced-motion path with its own toggle. Every company and figure on it is fictional demo data.

## Dictionary: the reusable parts

<a href="/dictionary/"><img src="/work/design-systems/dictionary.jpg" alt="The Dictionary of Portable UI and UX Tools, presented as a bound reference volume." width="1200" height="750" loading="lazy" /></a>

Dictionary collects small components that carry their own behaviour and take on the look of whatever page hosts them. Each one is themed through CSS custom properties that an ancestor can set, and each stays legible with no JavaScript or with reduced motion. The first entry is the Bubble, a description that pops out of the page on scroll and tucks into a recall pill, which I extracted from Broadsheet.

## Why they are written down

The two full systems are codified the same way: tokens in CSS and JSON, written specs for language, components and motion, and a dependency-free reference page. That shape makes them portable, and it is also what lets an agent use them. The designer agent in the [campaign case study](/work/campaign-pipeline) works from these files.
