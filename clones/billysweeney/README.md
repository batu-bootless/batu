# billysweeney.com clone

A local Next.js rebuild of https://billysweeney.com/, made with the `clone-website` skill.
Layout, styles, animations and interactions follow the source exactly; see
`docs/research/billysweeney/page-brief.md` for what was inspected and how it maps to code.

This is a study copy of someone else's personal site. Keep it local: don't deploy or publish it
as it is.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

`npm run dev` and `npm run build` first download the site's font and images into
`public/sites/billysweeney/` (`npm run assets` does only that). Those files belong to the
site's owner, and the Roobert font is licensed, so they are git-ignored.

## Check

```bash
npm run check      # lint + typecheck + production build
```
