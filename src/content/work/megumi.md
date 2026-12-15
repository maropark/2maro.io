---
title: "A salon site that runs the salon"
kicker: "megumi.care · back office · bookie"
summary: "A head spa's website, rebuilt from a Squarespace template into a scroll narrative, then grown into the salon's gift store, back office and booking assistant."
role: "Design and engineering"
year: "2026"
tools: ["HTML and CSS", "Canvas", "Cloudflare Pages and D1", "Stripe", "React"]
cover: "/work/megumi/cover.jpg"
coverAlt: "Three screenshots of megumi.care taped to a notebook page: the old Squarespace site, the redesign under a blue sky, and the same page at dusk with snow and a string of lights."
order: 1
links:
  - label: "megumi.care"
    href: "https://megumi.care"
  - label: "Without the season"
    href: "https://megumi.care/?season=off"
---

MEGUMI is a head spa and hair salon in Virgil Village, Los Angeles. I took on its website in June 2026. Since then the home page has had four faces, and behind it I built the software the salon runs on: gift cards, the staff schedule, payroll exports and a booking assistant.

## Before: eight pages on Squarespace

<figure>
  <img src="/work/megumi/before.jpg" alt="The old megumi.care: a logo above a stock photograph of a misty forest, with the line Hair Design with Care." width="1200" height="750" loading="lazy" />
  <figcaption>megumi.care in August 2025, the latest copy the Internet Archive kept.</figcaption>
</figure>

The site before mine was a Squarespace template: eight separate pages and a Get in Touch button. By the time I took it on, the salon had replaced the forest with its own photograph of the sky. The salon's words and prices were good, so I kept them as they were, and the photograph too. What changed was everything around them.

Nothing that pointed at the old site broke. Each of the eight old addresses redirects to the chapter that absorbed it, so a link on a printed card or in an old Instagram caption still lands somewhere sensible.

## The first version: one page that breathes

<div class="shot-row shot-row--pair">
  <figure>
    <img src="/work/megumi/study.jpg" alt="The design study: the word MEGUMI in a large serif on warm paper, with cherry blossom at the right edge." width="1200" height="750" loading="lazy" />
    <figcaption>The design study, June.</figcaption>
  </figure>
  <figure>
    <img src="/work/megumi/launch.jpg" alt="The launched site: a full-screen photograph looking up through branches at a blue sky, with the words Design, Hair, with, Care scattered across it." width="1200" height="750" loading="lazy" />
    <figcaption>What launched, August.</figcaption>
  </figure>
</div>

It began as a design study. I took the structure of a scroll narrative from a teardown of a restaurant site that sells a dream maze, and retuned every dial for the opposite feeling. The scroll floats where that one snaps. The head spa steps pass slowly. The Ritual chapter goes dark, like closed eyes.

For launch, the salon's photograph of the sky took over the first screen, with the tagline scattered across it the way the salon already had it.

<div class="shot-row shot-row--pair">
  <img src="/work/megumi/launch-philosophy.jpg" alt="The Philosophy chapter: More than a salon. A sanctuary. set in a large serif on warm paper." width="1200" height="750" loading="lazy" />
  <img src="/work/megumi/launch-ritual.jpg" alt="The page fading from paper into the dark Ritual chapter, with the two head spa menus as cards." width="1200" height="750" loading="lazy" />
</div>

The page is plain HTML, CSS and JavaScript with no build step and one vendored dependency. It reads fully with motion turned off, and the Book buttons are phone links in the markup, so booking works with no script at all.

## The canvas layer: real text, drawn as a material

<figure>
  <img src="/work/megumi/canvas-smoke.jpg" alt="The Philosophy headline drawn in soft grey smoke that rises from an incense stick at the left edge." width="1200" height="750" loading="lazy" />
  <figcaption>The Philosophy headline condenses out of incense smoke.</figcaption>
</figure>

In December I added a layer that CSS cannot reach. HTML-in-Canvas is a new browser API that lets a canvas draw live HTML. The headings stay real text in the page, where they can be selected, read aloud and indexed. The canvas takes a picture of them and paints that picture as a material.

<div class="shot-row shot-row--pair">
  <figure>
    <img src="/work/megumi/canvas-wood.jpg" alt="The Menu chapter as an oak board, with the service names and prices carved into the grain." width="1200" height="750" loading="lazy" />
    <figcaption>The menu, carved into an oak board.</figcaption>
  </figure>
  <figure>
    <img src="/work/megumi/canvas-paper.jpg" alt="The Space chapter as letterpress on cotton paper, crossed by the shadow of a branch and a window frame, with a red seal." width="1200" height="750" loading="lazy" />
    <figcaption>The Space, pressed into cotton paper.</figcaption>
  </figure>
</div>

Safari does not have the API, and that means every iPhone. There, a canvas over each heading draws the words itself, and the real text only goes clear once that drawing has succeeded. You can see that path in any browser at [megumi.care/?canvas=off](https://megumi.care/?canvas=off). Reduced motion gets a still frame.

## Winter: the first season

<figure>
  <img src="/work/megumi/winter.jpg" alt="The winter home page: the same sky photograph at blue hour with falling snow, and a string of coloured lights woven through the navigation." width="1200" height="750" loading="lazy" />
  <figcaption>The home page through the holidays.</figcaption>
</figure>

The canvas layer is built as seasons. Winter is the first: blue hour, snowfall, a tagline that gathers out of snow, and a string of lights woven over and under the menu and once around the Book button. It is on through the holidays and switches itself off on 7 January, when the page goes back to [its ordinary self](https://megumi.care/?season=off). A spring season is already written.

A holiday closing also needed saying. That is a small notice, posted by adding one entry with a start and an end date.

## Behind the page: the back office

<figure>
  <img src="/work/megumi/backoffice.jpg" alt="The back office Schedule page: a week of planned shifts for four people, with one request to change a shift waiting for a manager to approve or decline." width="1200" height="750" loading="lazy" />
  <figcaption>The Schedule page, shown with invented staff.</figcaption>
</figure>

Leaving Squarespace meant replacing its shop, which sold the salon's gift cards. That became a small store on Stripe Checkout, and the back office grew from there.

- **Gift cards.** A guest pays through Stripe and gets a code by email. The front desk redeems it at the chair, in part or in full. Managers can void or refund one.
- **Sign-in with no passwords.** Staff sign in with a one-time code sent to their email. What each person may do comes from the Team page, and every API checks it on the server.
- **Schedule and hours.** Managers plan the week. Staff ask to change, drop or add a shift, and a manager approves. I built a time clock first and retired it a week later. Hours now come from the schedule.
- **Payroll.** A week of hours exports as a detailed CSV, for Square Payroll, or in ADP RUN's format. A scheduled Worker emails the team their week on Monday morning.

The back office is a React app that shares the marketing site's paper and ink. The rest is Cloudflare Pages Functions over a D1 database, with 546 tests.

Each new piece ships switched off. Client accounts, memberships, inventory and a pickup-only store are built and open on staging, and on the live site they are for managers only until the salon decides to open them.

## bookie: a booking assistant that cannot book by itself

<div class="shot-row shot-row--pair shot-row--narrow">
  <figure>
    <img src="/work/megumi/chat-summary.jpg" alt="The booking chat: a guest asks for a head spa, the assistant offers a time, and a summary appears with a Confirm button." width="800" height="1200" loading="lazy" />
    <figcaption>The summary is written by code.</figcaption>
  </figure>
  <figure>
    <img src="/work/megumi/chat-booked.jpg" alt="The booking chat after Confirm is tapped: a message that begins Booked, with the service, the day, the time and the price." width="800" height="1200" loading="lazy" />
    <figcaption>So is the confirmation.</figcaption>
  </figure>
</div>

The salon takes bookings by phone. To take them online without making it change calendars, I started bookie: a small agent that books into whatever system a business already uses. Square Appointments is the first one it is written for.

Three rules shape it.

1. **The model proposes and code commits.** No tool the model can call writes to a calendar. It can only propose. Code writes the summary and books on a tapped Confirm or a plain yes.
2. **Who the customer is comes from the channel.** A booking can be changed only by the person it was made for.
3. **Code writes what people agree to.** Summaries and confirmations come from the booking system. A time, date or price in the model's own reply has to match something it was shown, or the reply is sent back.

On megumi.care the chat opens from the same Book buttons. The page talks only to megumi.care, which adds the salon's key on the server and passes each message on.

To be plain about where this stands: the pictures above replay bookie's own test conversation in the real chat panel. Its tests run against a stand-in calendar and a scripted model. On the live site the chat is for the salon's team, and guests still book by phone. Opening it to guests is the salon's call.

## What I would point to

- **Continuity.** The salon's words and prices carried over unchanged, every old address still lands, and a Book button with no script is still a phone link.
- **Text stays text.** The smoke, the oak and the snow are drawn from real headings, and each has a fallback that was tested on a phone.
- **Gates on the server.** Roles are checked in every Function, and a missing setting closes a door.
- **Switches.** New features reach the live site switched off, and the salon chooses when each one opens.
