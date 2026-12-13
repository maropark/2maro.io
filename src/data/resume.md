# Maro Park

Los Angeles, CA · [2maro.io](https://2maro.io) · [linkedin.com/in/maropark](https://linkedin.com/in/maropark) · [github.com/maropark](https://github.com/maropark)

## Summary

Tech lead and full-stack engineer with 5+ years building production systems. Most recently I set the technical direction for a multi-brand e-commerce platform (architecture, backlog, review standards and cutovers across storefronts, fulfillment, metrics and customer identity), shipping ~1,130 merged PRs in about 14 weeks. Before that, distributed caching, authorization services, and forward-deployed LLM tooling at General Motors. I treat correctness as a design problem: one writer per fact, versioned contracts between systems, and money paths the database enforces.

## Experience

### Tech Lead — DTC E-Commerce Health Tech Company
*Jul 2026 – Present*

- Led technical direction for a five-system commerce platform serving two live brands and a 3–4 person engineering group plus contractors: ~1,130 merged PRs across 9 repositories in ~14 weeks, and a backlog of 1,000+ tickets across 40 projects that I stood up and decomposed from the live systems.
- Set the standards every contributor ships through: AI code review on 4 repositories with a risk-path approval policy, adversarial review on every PR, CODEOWNERS on deploy paths, and versioned cross-system contracts. Measured the review loop (80 PRs, 365 rounds, 85% of findings after round one) and redesigned it around a delta review with a stop rule.
- Rebuilt the storefront the same day the hosting provider was lost, on Cloudflare Workers and a company-owned Supabase project with merge-to-deploy CI: replayed 916 migrations, deployed 366 functions, restored 75k+ accounts and 35k+ orders, and took live orders again that day.
- Designed a metrics platform on a versioned facts-export contract, replacing math spread across ~20 edge functions and hand-ported between brands; empty repo to live in three days, then 9 department reports in an afternoon.
- Designed a cross-store customer identity and consent service: one person ID across four systems, auto-merging only verified keys; cut ingest from 93 s to ~8 s per 200 records and narrowed the marketing audience from a union of 10 tables to 10.9k opted-in people.
- Turned one brand's fulfillment tool into a multi-store platform: second instance productionized in 3 days, primary brand cut over by shadow-store rehearsal and refusing deploy guards; two brands now ship from a 4 GB database where the predecessor needed 16 GB. Unified carrier routing across three label APIs on one paid-SLA policy.
- Fixed a checkout overcharge by orchestrating agents: a 46-agent adversarial diagnosis, then 8 stacked PRs each implemented by one agent and reviewed by another, which caught 5 money defects before merge; the invariant became a CI guard, and 0 of 183 orders were affected after deploy.

### Full Stack Software Engineer — General Motors
*Feb 2021 – May 2026*

- Forward deployed: architected a greenfield LLM service (gpt-4o) for user-auth triage with tested guardrails, turned REST APIs into an MCP server integrating Slack, Glean, and Outlook, and keynoted on an agentic Claude Code and Cursor workflow driving Jira stories through Playwright TDD to a PR.
- Designed distributed caching infrastructure reducing backend API load by 95% under high concurrency; architected authorization and permission services for enterprise access-control workflows (Java Spring, C# .NET, Python, Node.js).
- Developed React/TypeScript administration tooling, rebuilt its i18n, table, and data-collection systems for scale, and migrated CI/CD from Azure DevOps to GitHub Actions.

### Founder — Food Loop
*Jun 2019 – Dec 2020*
- Founded a campus mutual-aid initiative redistributing unused student currency, generating ~$80,000 per semester in pooled resources for low-income students.

## Projects

### 2chat.dev — multi-tenant AI support agent (SaaS)
- Generalized a single-store support agent into a multi-tenant API and one-script-tag widget with self-serve accounts and Stripe metered billing, built and launched in four days. Signed API keys, end-user tokens and tool calls; a function-only database role; a bounded 3-call agent loop with reserve-then-settle cost limits (~$0.0003 per answer) and per-tenant retention.

### Renuwly — members-only e-commerce platform (renuwly.com)
- Architected a custom commerce stack as three independently deployed services joined by signed, default-off connectors: Stripe checkout and subscriptions with idempotent webhooks, inventory, refunds and a staff console. Least-privilege schemas per feature, flagged releases with recorded rollbacks, an AI support agent scoring 27/27 on its eval, and deploys that smoke-test and roll back automatically.

### Designer agent and campaign pipeline — Renuwly
- Built a Claude Code agent that stops for approval of the brief, model, prompt and cost, then shipped a campaign from one source: generated photographs and lettering, a Python and ffmpeg step that cuts lettering into alpha masks, and a Node script driving headless Chrome to export six slides, a reel and the email art.

## Education

### University of Illinois at Chicago
*2018 – 2020*
Computer Science — Minor: Global Asian Studies

## Skills

- **Leadership:** technical direction, epic and ticket decomposition, code-review governance, cutover and migration planning, incident follow-up
- **Languages and frameworks:** TypeScript, React, Next.js (App Router), Node.js, Python, Java, Spring Boot, SQL
- **Data:** PostgreSQL (RLS, triggers, partial unique indexes as concurrency gates), distributed caching, idempotency, outbox and append-only ledgers
- **Infrastructure:** AWS, Azure, Cloudflare Workers, Vercel, Supabase, Neon, Docker, Kubernetes, GitHub Actions
- **Applied AI:** Anthropic API, bounded tool-using agents with cost caps and evals, multi-agent implement-and-review workflows, MCP servers
