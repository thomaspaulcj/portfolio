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

## Current State (Sat Dec 2026)

- Redesign (hero sculpture, project gallery + dialog, about, recognition, contact): done locally, lint and build pass, checked at desktop and 390px widths.
- Not yet committed or pushed, so production still serves the first Next.js version.

## Open Questions / What's Next

- [ ] Commit and push the redesign to `main` to deploy.
- [ ] `public/portrait.jpg` and root `main.jpg` are now unused.
- [ ] Google Fonts loaded via CSS `@import`; consider `next/font` for performance.
- [ ] No test setup exists; adding one needs a dependency decision.
- [ ] Replace project illustrations with real screenshots when available.
