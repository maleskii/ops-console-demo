# Ops Console demo

A small internal operations console for a made-up wholesale and e-commerce company.
All data is fictitious and generated from a fixed seed. No real company or customer is shown.

Live: https://maleskii.github.io/ops-console-demo/

## Screens

| Path | What it shows |
|---|---|
| `/` | P&L by sales channel, with two charts covering the last 12 months |
| `/inventory` | Days of cover per product, with status filters and search |
| `/onboarding` | Customer registration queue with automatic checks and an approve flow (the ERP call is simulated) |
| `/close` | Monthly close: statement lines mapped to P&L accounts, with a review list |
| `/about` | What the demo is and how real versions are built |

## Stack

Next.js (App Router), TypeScript, Tailwind CSS and Recharts. There is no database in this demo:
`src/lib/data.ts` generates everything.

## Run locally

```
npm install
npm run dev
```

Static build for GitHub Pages: `GITHUB_PAGES=1 npm run build` (output in `out/`).
