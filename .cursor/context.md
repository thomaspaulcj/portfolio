# Captain's Log — Portfolio

## Architecture Decisions

| Date | Decision | Why |
|---|---|---|
| Dec 2026 | Next.js App Router (JS, no TypeScript/Tailwind) replaces static HTML/CSS | Room to grow; old site recoverable in Git history |
| Dec 2026 | Host on Vercel instead of Netlify | Native Next.js support; Porkbun DNS points root A to `216.198.79.1` and `www` CNAME to Vercel |
| Dec 2026 | `www.thomaspaulcj.work` is primary; apex redirects to it | Set in Vercel Domains |
| Dec 2026 | Project art is CSS/SVG illustrations, not screenshots | No real product screenshots available yet |

## What Was Tried / Learnt

- Vercel project still had the "Other" framework preset from the static site; switched to Next.js in project settings (and `vercel.json` sets `framework: nextjs`).
- The Porkbun `*` wildcard record (pointing to Netlify) was removed during the DNS switch; other subdomains no longer resolve.
- EchoBI chart illustration overlapped its tagline on mobile; moved it lower under the 760px breakpoint.
- [x] Redesign pushed as `f7bb535`; Vercel built it from `main` in about a minute and the commit status on GitHub reports success.

## Current State (Sat Dec 2026)

- Redesign (hero sculpture, project gallery + dialog, about, recognition, contact): live on www.thomaspaulcj.work; apex redirects with a 308.

## Open Questions / What's Next

- [ ] `public/portrait.jpg` and root `main.jpg` are now unused.
- [ ] Google Fonts loaded via CSS `@import`; consider `next/font` for performance.
- [ ] No test setup exists; adding one needs a dependency decision.
- [ ] Replace project illustrations with real screenshots when available.
