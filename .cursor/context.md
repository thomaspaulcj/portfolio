# Captain's Log — Portfolio

## Architecture Decisions

| Date | Decision | Why |
|---|---|---|
| Dec 2026 | Next.js App Router (JS, no TypeScript/Tailwind) replaces static HTML/CSS | Room to grow; old site recoverable in Git history |
| Dec 2026 | Host on Vercel instead of Netlify | Native Next.js support; Porkbun DNS points root A to `216.198.79.1` and `www` CNAME to Vercel |
| Dec 2026 | `www.thomaspaulcj.work` is primary; apex redirects to it | Set in Vercel Domains |
| Dec 2026 | Project art is CSS/SVG illustrations, not screenshots | No real product screenshots available yet |
| Dec 2026 | Combined immersive backdrop, warm editorial typography, canvas sculpture and project dialogs; native light/dark switch | Thomas asked to combine both designs and support both themes |
| Dec 2026 | `new-design` uses raw WebGL, CSS scroll-driven animations and native `<details>`, with no animation libraries | Workspace rule: no new dependencies without approval |
| Dec 2026 | Fonts load through `next/font/google` on `new-design` (Bricolage Grotesque, Instrument Serif, JetBrains Mono) | Replaces the render-blocking CSS `@import` |
| Dec 2026 | Unit tests run on Node's built-in runner (`npm test`); pure logic lives in `src/lib/*.mjs` | Gives test coverage without adding a test framework |

## What Was Tried / Learnt

- Vercel project still had the "Other" framework preset from the static site; switched to Next.js in project settings (and `vercel.json` sets `framework: nextjs`).
- The Porkbun `*` wildcard record (pointing to Netlify) was removed during the DNS switch; other subdomains no longer resolve.
- EchoBI chart illustration overlapped its tagline on mobile; moved it lower under the 760px breakpoint.
- [x] Redesign pushed as `f7bb535`; Vercel built it from `main` in about a minute and the commit status on GitHub reports success.
- The "Live demo" links in the GitHub profile README (Calm.ai, Will it rain) return 404, so `new-design` links repositories only.
- A transform animation on an ancestor breaks `position: fixed` children, so the work list (which holds the hover preview) has no scroll reveal.
- LinkedIn's About and role editors are contenteditable; `execCommand("insertText")` fills them, and saving a role triggers a "share your new position" prompt that must be dismissed.

## Current State (Sat Dec 2026)

- `main` and `new-design`: combined portfolio with animated WebGL backdrop in dark mode, warm light mode, three-shape canvas sculpture, four featured project dialogs and two archive projects. Includes Software Engineer I at PriceSenz, biography, IEEE publication and recognition. Published to the connected production branch at Thomas's request on 5 Dec; verify the Vercel deployment for the latest commit.
- Theme switch follows system preference until the visitor chooses a mode, persists the choice, and initializes before paint. Both modes checked on desktop; mobile checked at 390px with no horizontal overflow. Project selection, Escape dismissal, archive expansion and saved theme after reload verified; no browser console errors. Build, lint and 10 tests pass. No dependencies added.
- LinkedIn (5 Dec): About rewritten around the PriceSenz role, a description added to the role, and the banner replaced with one rendered from the `new-design` light field; the previous About and banner are saved outside the repo in `cj/linkedin/`.
- Vercel builds `new-design` as a preview at `portfolio-git-new-design-cj-4944.vercel.app` (behind Vercel login).
- 5 Dec: added a gallery/index switch to `new-design`, with six direct project selectors, animated blueprint panels and previous/next controls. Overlaid, inactive/inert stories reserve a stable panel height. Verified all six selections, keyboard wrapping, index expansion, repository targets and 390px layout; lint, 10 tests and production build pass. Local production preview restored at `http://localhost:3100` (bound to `127.0.0.1`).

## Open Questions / What's Next

- [x] Combined design promoted from `new-design` to the Vercel production branch at Thomas's request.
- [x] GitHub profile redesigned separately in `cj/github-profile`; current links use the custom domain and project repositories.
- [ ] Link the IEEE Xplore paper once the direct URL is known (the lnkd.in short link cannot be resolved outside LinkedIn).

- [ ] `public/portrait.jpg` and root `main.jpg` are now unused.
- [x] Fonts use `next/font`; tests use the Node built-in runner.
- [ ] Replace project illustrations with real screenshots when available.

## Latest revision — 5 Dec 2026

Thomas preferred the previous cobalt portfolio over the editorial redesign. Restored its full stack developer hero, WebGL field, stack visualization, six-project gallery/index, biography and recognition. Retained an accessible text-only light/dark switch with saved preference and system default. Removed decorative arrow symbols, the sun/moon icon and generic taglines from the active page. Employer project names remain private. Build, lint and all 10 existing tests pass; checked desktop/mobile, theme persistence, gallery selection and index expansion with no console errors or mobile horizontal overflow. Production branch updated at Thomas's request. Earlier combined-layout notes above are historical.
