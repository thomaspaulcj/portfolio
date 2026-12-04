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

- `src/app/page.js`: portfolio sections and links
- `src/app/project-gallery.js`: project cards, filters, and project dialog
- `src/app/sculpture.js`: interactive canvas sculpture in the hero
- `src/app/globals.css`: layout, colors, responsive styles, and motion
- `src/app/layout.js`: page title, description, and Open Graph metadata
- `public/profile.png`: portrait

## Deployment

Connect this repository to the existing Vercel `portfolio` project, with `main` as its production branch and the repository root as its Root Directory. `vercel.json` selects the Next.js framework, installs the lockfile dependencies with `npm ci`, and runs the production build. The Next.js default output is used.

Keep the existing custom domains attached to that Vercel project. No further DNS changes are needed when publishing source updates. Commits pushed to the connected production branch trigger deployment.

The old HTML/CSS version remains recoverable through Git history.
