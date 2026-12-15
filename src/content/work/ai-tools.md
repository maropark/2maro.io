---
title: "Tools that keep agents on a short leash"
kicker: "review-bot · 2chat.dev · Atelier"
summary: "A pull-request reviewer that works with any model, a support agent sold as an API, and a desktop canvas for steering coding agents."
role: "Design and engineering"
year: "2026"
tools: ["TypeScript", "Cloudflare Workers", "Postgres", "Rust and Tauri"]
cover: "/work/ai-tools/cover.jpg"
coverAlt: "Three index cards taped to a notebook page, one each for Atelier, 2chat.dev and review-bot, with a short spec on each."
order: 4
links:
  - label: "review-bot on GitHub"
    href: "https://github.com/maropark/review-bot"
  - label: "2chat.dev"
    href: "https://2chat.dev"
---

Most of what I have learned about building with models is about limits: what the model may touch, how many times it may try, and who signs off. These three tools are that idea at three sizes.

## review-bot

An automated pull-request reviewer that is not tied to one AI vendor. For every pull request marked ready, and again on each push, it does four things.

1. **Triage.** From cheap signals alone (which paths changed, how big the diff is, what CI says, who the author is) it picks a review tier.
2. **Review.** It reviews against the repository's own written protocol, read from the repository at run time.
3. **Post.** The findings go on the pull request, and the first line is the triage decision, so anyone can see why it got the review it got.
4. **Approve.** Only when the tier allows it, nothing blocking is open, and the branch has not moved since the review.

It is TypeScript, ships as one bundled file with no dependencies and no vendor SDK, and talks to any OpenAI-compatible endpoint.

## 2chat.dev

A customer support agent sold as an API, with a widget that installs in one script tag. I generalized a single store's support agent into a multi-tenant product with self-serve accounts and Stripe metered billing, and designed, built and launched it in four days.

- **A bounded loop.** At most three model calls, with structured output and a mechanical check on what comes back. Handing over to a person involves no model at all.
- **Cost as a database rule.** Each answer reserves its cost before the call and settles it after, in Postgres, at about $0.0003 per answer.
- **Least privilege.** Tool calls to each business's own endpoints are signed, and the runtime database role can call functions but never write tables.

It runs on Cloudflare Workers with Neon Postgres and the Anthropic API.

## Atelier

A desktop app in Tauri, Rust and React: a node-graph canvas that orchestrates Claude Code agents across work items. Each finished run spawns a review node on the canvas with the diff, the changed files and inline previews. Atelier's own features are planned and dispatched through the same canvas, so the tool reviews each change to its own code.

Atelier is private and still in progress.
