# Incredible Intelligence

A data-backed growth workspace built for the **Incredible - Head of Growth** role.

- Live demo: https://incredible-intelligence.vercel.app
- Job posting: https://www.incredible.one/careers/head-of-growth

> Unofficial portfolio by Leo Park. Not affiliated with Incredible. Built from public data only; all figures are public estimates and observations collected on 2026-12-22.

## What's inside

| Section | Contents |
| --- | --- |
| Overview | Monthly traffic estimate (25.8K visits, -11.4% MoM) with channel mix, 16 collected public reviews, and cumulative funding of $26.5M |
| Creator Scout | 98 YouTube creators scored for outreach fit, based on the sampled uploads in the research snapshot |
| Growth Research | Search interest (196 records), market demand, channel opportunities and competitor intelligence against Claude, ChatGPT, Gemini, Perplexity, Manus and Genspark |
| Plan | 90-day roadmap for the role in 19 tasks |

Incredible (incredible.one) builds an AI agent that works on your computer: talk or type, it sees your screen and operates your browser, files and apps on Mac and Windows.

The live demo is read-only: every visitor gets a viewer session, with no sign-in and no access code. English is the default language; Korean is a toggle.

## Stack

Next.js 16 (App Router) - React 19 - TypeScript - Tailwind CSS 4 - SQLite (node:sqlite)

## Run locally

```bash
npm install
npm run dev     # http://127.0.0.1:6119
```
The database snapshot used by the demo lives in `seed/workspace.sqlite`.

## Notes on data and credentials

- No API keys or credentials live in this repository. Deployment-only settings are documented in `.env.example` and are set through the deployment platform's environment variables.
- Personal contact fields are stripped from viewer responses and from the published seed; the public demo shows aggregate and company data and public channel statistics only.
- Every metric is a public estimate (public review platforms, YouTube public stats, traffic estimates) and is labelled as such in the UI.
- AI-assisted features (Leo chat, the daily summary, review judgement) are closed to visitors on the public demo and run only where a model key is configured server side.

Rules for AI agents working in this repository: see `AGENTS.md`.