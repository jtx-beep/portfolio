# Portfolio: Ubachukwu C. Justus

A portfolio site that shows the websites I've built, with a case study page for each one. It's built with Next.js and React, uses plain CSS, and needs no database or environment variables.

## Change the content

- **Your details** (name, bio, phone, WhatsApp, email): `src/data/site.ts`
- **Projects** (order, text, screenshots, live links): `src/data/projects.ts`
  - To link a live site, paste its address into that project's `liveUrl`. A "Visit the site" button then appears.
  - To add a project, put its screenshots in `public/work/<project-name>/` and copy an existing entry.
- **Photo credits**: `src/app/credits/page.tsx`
- **Colours and fonts**: the top of `src/app/globals.css`

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy

Import the GitHub repository on vercel.com (free Hobby plan). No settings or environment variables are needed.

If the files were uploaded flat through GitHub's web uploader (names like `src__app__page.tsx`), `restore-folders.mjs` puts them back into their folders automatically when the build runs.
