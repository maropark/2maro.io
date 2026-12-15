---
title: "A campaign from one source file"
kicker: "designer agent + generated art"
summary: "A designer agent that stops for approval, and a pipeline that turns one approved direction into six slides, a reel and an email."
role: "Design, art direction, engineering"
year: "2026"
tools: ["Claude Code", "Python", "ffmpeg", "headless Chrome"]
cover: "/work/campaign/cover.jpg"
coverAlt: "Four campaign slides taped to a notebook page: the words Transparency, Choice and Fair in brush lettering, each with a black and white photograph."
order: 2
---

Renuwly is a small e-commerce brand I run. Its marketing has one designer, and that designer is an agent I built. The interesting problem was never getting a model to make a picture. It was deciding where a person has to say yes.

## The agent stops before it spends

The designer is a custom Claude Code agent. It works from a written brand file and my codified design systems, and it has to stop at fixed gates: an exact brief, the words, and a media check-in that names the model, the prompt and the estimated cost. Nothing is generated until each one is approved.

The gates exist because approvals change. For this campaign the first note was approved, slept on, and replaced the next day. The agent treats that as a new brief. It settles the words first, then the pictures, and rebuilds every channel from the one source so no slide keeps the old line.

## One generated word, any color

<div class="shot-row shot-row--2">
  <figure>
    <img src="/work/campaign/lettering-raw.jpg" alt="The word Choice in dark plum brush lettering on a plain white sheet." width="1100" height="614" loading="lazy" />
    <figcaption>The generated sheet.</figcaption>
  </figure>
  <figure>
    <img src="/work/campaign/slide-3.jpg" alt="A campaign slide: a walker at a fork in a path, with the word Choice set in coral below." width="720" height="900" loading="lazy" />
    <figcaption>The same word on a slide.</figcaption>
  </figure>
</div>

The photographs, the brush lettering and the handwriting were generated with Nano Banana Pro through OpenRouter: 21 images for $2.93 against an approved $5. Every generated word and digit was read against the approved text before it was used, and each folder keeps its prompts and the takes that were not used.

A generated sheet of lettering is a flat picture, which is not much use to a layout. So a Python and ffmpeg step flattens each sheet to ink on white, finds every written line, and cuts each painted word out as a transparency. From then on a word is a mask, and the layout can set it in any color on any background. That is how the same "Choice" is plum ink on the sheet and coral on the slide.

To be plain about the technique, the line finding and masking are classical image processing, not a segmentation model.

## One layout, every channel

<div class="shot-row shot-row--4">
  <img src="/work/campaign/slide-1.jpg" alt="Slide one: Renuwly stands on three things. Transparency, Choice, Fair." width="720" height="900" loading="lazy" />
  <img src="/work/campaign/slide-2.jpg" alt="Slide two: a glass of water held up to the sun, with the word Transparency." width="720" height="900" loading="lazy" />
  <img src="/work/campaign/slide-4.jpg" alt="Slide four: bread passed along a long outdoor table, with the word Fair." width="720" height="900" loading="lazy" />
  <img src="/work/campaign/slide-6.jpg" alt="Slide six: a handwritten note that reads More are on the way. Stay well informed. Signed Ren." width="720" height="900" loading="lazy" />
</div>

A single HTML file lays out every slide, reel frame and email picture from those masks and the photographs. A Node script drives headless Chrome to photograph it: six 1080 by 1350 slides, the frames of a 15-second 1080 by 1920 reel, and the email art. A change to a word or a photograph is made once, and every channel picks it up on the next build.

## What I would point to

- **The gates.** Brief, words, then model, prompt and cost. The model is one step in the pipeline, and a person approves the direction before it runs.
- **The receipt.** Every run logs its model, prompts, unused takes and spend against a cap.
- **The rebuild.** The whole pack comes back from a short list of commands, so a late change of mind costs minutes.
