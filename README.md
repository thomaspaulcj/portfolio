# Thomas Paul CJ — Portfolio

Personal portfolio built with Next.js App Router and React, deployed on Vercel at https://www.thomaspaulcj.work.

## Local development

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open the local address printed by Next.js. Run `npm run build` for a production check, `npm start` to serve the production build, and `npm run lint` for ESLint.

## Content

- `src/app/page.js`: page sections, current role, recognition, and links
- `src/lib/projects.mjs`: project list shown in the work section
- `src/app/project-gallery.js`: featured projects, accessible detail dialogs, and project archive
- `src/app/figures.js`: blueprint drawings for each project
- `src/app/backdrop.js`: WebGL light field behind the page
- `src/app/signal-engine.js`: interactive canvas sculpture with three shapes
- `src/app/theme-switch.js`: light/dark switch, system preference, and saved visitor choice
- `src/app/local-time.js`: Kochi clock
- `src/app/globals.css`: layout, colors, responsive styles, and motion
- `src/app/layout.js`: fonts, page title, description, and Open Graph metadata
- `public/profile.png`: portrait

Run `npm test` for the unit tests in `tests/` (Node's built-in test runner, no extra packages).

## Deployment

Connect this repository to the existing Vercel `portfolio` project, with `main` as its production branch and the repository root as its Root Directory. `vercel.json` selects the Next.js framework, installs the lockfile dependencies with `npm ci`, and runs the production build. The Next.js default output is used.

Keep the existing custom domains attached to that Vercel project. No further DNS changes are needed when publishing source updates. Commits pushed to the connected production branch trigger deployment.

The old HTML/CSS version remains recoverable through Git history.
