# Brief

<!-- One page max. Filled by Grok Bot, validated by Clément. Replace what is no longer true, do not append history. -->

## Project goal & audience

Concept B2B SaaS showcase for **Northbeam**, a fictional light-mode client portal for agencies (timelines, deliverable approvals, invoices, files), built as a portfolio showcase for Clément Geyer to demonstrate product UI, interactive state, keyboard accessibility, and pricing calculators to prospective freelance clients.

## Stack

Next.js 16 (`16.5.3`, App Router, `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`), React 19 (`19.3.1`), TypeScript 6 (`strict`), ESLint 9 (`eslint-config-next`), CSS Modules (no UI library), `next/font/google` (`Plus Jakarta Sans`, `JetBrains Mono`, self-hosted at build time), inline SVG & pure CSS graphics only, Node.js 20 (`.nvmrc`), scripts: `dev`, `build`, `start`, `lint`, `typecheck`.

## Current priorities, in order

1. Update `README.md` to replace remaining Cloudflare Pages notes with Vercel static export settings (`npm run build`, output `out`, Node 20).
2. Keep the showcase stable and deployable on Vercel; no new features unless a `ready` issue is queued.

## Decisions made & why

- Static interactive SaaS routes (`/`, `/demo/`, `/pricing/`, `/404`): Landing page with live 4-tab portal preview, full interactive portal demo (Timeline, Approvals, Invoices drawer, Files preview modal, `⌘K`/`Ctrl+K` command palette, accessible toast live region), and billing/seat pricing calculator — all client-side with fictional data.
- No external UI library or backend: Keeps bundle lean, accessible, and self-contained for static export.
- Branch discipline: All changes land on `debug`; Clément promotes `debug` to `main` by hand.

## What I do not want

- Real authentication, backend APIs, payment processing, or analytics trackers.
- External image dependencies or third-party component libraries.
- Automated PRs or merges targeting `main`.
- Cloudflare Pages references left in workflows or docs.
