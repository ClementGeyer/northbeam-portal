# Northbeam

A light-mode client portal for agencies. Clients can follow milestones, approve deliverables, pay invoices and get files from one workspace.

> Concept showcase. The brand, the clients and all the data are fictional. Every graphic is inline SVG or pure CSS: there are no external images, trackers or runtime API calls.

**Stack:** Next.js 16 (App Router, `output: "export"`), React 19, TypeScript (strict) and CSS Modules. There is no UI library.

## Local development

Requires **Node.js 20** (see `.nvmrc`).

```bash
nvm use          # Node 20
npm install      # install dependencies
npm run dev      # dev server → http://localhost:3000
npm run lint     # ESLint (next/core-web-vitals + TypeScript)
npm run build    # type-check + static export → out/
npm start        # serve the built out/ folder locally
```

## Routes & interactive features

| Route | What's there |
| --- | --- |
| `/` | Hero with a live 4-tab portal preview (Timeline, Approvals, Invoices, Files) and arrow-key tab navigation. Also has a client logo strip, a workflow breakdown and a conversion band. |
| `/demo/` | The full interactive portal. **Timeline**: milestone checkboxes and a progress bar. **Approvals**: status filters, Approve / Request Changes, and a comment thread. **Invoices**: status filters, sorting, search, and a slide-in invoice drawer where you can mark an invoice paid. **Files**: category filters, search, a preview modal and a copy-share-link button. Press **⌘K / Ctrl+K** to open the command palette (navigate, filter invoices, quick actions). Toast confirmations are read out by screen readers through a polite live region. |
| `/pricing/` | Monthly/annual billing toggle, calculator for seats and active client portals, plan recommendation, and an FAQ. |
| `/404` | Custom not-found page with links back home and into the demo. |

## Quality notes

- **Motion:** state changes (tabs, checkboxes, drawer, modal, palette, pricing toggle) use restrained `150ms ease` transitions. `prefers-reduced-motion: reduce` turns off non-essential motion everywhere.
- **Accessibility (WCAG AA):** all text/background token pairs reach at least 4.5:1. Each route has semantic landmarks and exactly one `<h1>`. Tabs use `tablist`/`tab`/`tabpanel` roles. Dialogs use `aria-modal` with a focus trap, close on Escape and return focus when closed. Focus rings use `:focus-visible` in `--accent-cobalt`. Totals and toasts update through `aria-live="polite"`. Touch targets are at least 44×44px.
- **Responsive:** tuned for 16:10 desktops (1440×900, 1280×800). There is no horizontal overflow at 360px on any route, including the demo's tables, drawer, modal and command palette.

## Deploying to Cloudflare Pages

Connect the repository in Cloudflare Pages and use these settings:

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node.js version | `20` (set the `NODE_VERSION=20` environment variable, or rely on `.nvmrc`) |

`next build` writes a fully static site to `out/`, including `index.html`, `demo/index.html`, `pricing/index.html`, `404.html` and `icon.svg`. Trailing slashes are on, so routes resolve as `/demo/` and `/pricing/`. Cloudflare Pages serves `404.html` automatically for unknown paths.
