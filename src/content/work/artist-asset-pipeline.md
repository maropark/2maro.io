---
title: "Art by pull request"
kicker: "an asset pipeline for an illustrator"
summary: "An iPhone app where the illustrator adds art by pull request, CI proves everything a machine can prove, and a person keeps the taste."
role: "Engineering"
year: "2026"
tools: ["TypeScript", "Bun", "Playwright", "GitHub Actions"]
cover: "/work/asset-pipeline/cover.jpg"
coverAlt: "A hand-drawn flow: the artist adds art, CI checks it, contact sheets render, and a person reviews."
order: 5
---

Miru is an iPhone app I am building with React Native and Expo. Its rooms, items and pets are illustrated, and the illustrator is not an engineer. The pipeline's job is to let them ship art without me in the loop for anything a machine can check.

The app is unreleased, so this page shows the pipeline and none of the art.

## Art ships as data

One command scaffolds a new item. The illustrator drops in PNGs at three scales and opens a pull request. Nothing about the art lives in app code, so adding an item changes data and files, and the review is about the art.

## CI proves the facts

The check reads each PNG itself and does not trust its header. It verifies the file's structure, compares the dimensions with the plan for that scale, and decodes the pixels to confirm that art which should be transparent really has transparent pixels.

Then it renders labeled contact sheets: every item in every compatible room slot, for each supported species, with an explicit card when an item fits nowhere. A receipt lists each sheet with the hashes of its sources and its output, and a verifier fails the build if a page is missing.

## People keep the taste

Those checks establish technical facts. They cannot decide whether the art has the right style, expression or readability. So the last step is a person looking at the downloaded sheets, and every content change requests review from a code owner.

What carries over, I think, is the split itself. A pipeline earns trust by being exact about what it has proven, and by handing the rest to a person with everything they need to judge it.
