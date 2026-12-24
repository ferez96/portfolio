# Portfolio

One-page Next.js site, exported as static HTML and served at <https://ferez96.com/portfolio/>.

All the text lives in `app/data/profile.ts`. Edit that file to change roles, projects or skills.

## Setup

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Design

Plain CSS in `app/global.css`, no framework. The colours and type match [the blog](https://github.com/ferez96/blog), so change the tokens in both places. Printing the page gives a CV layout.

`public/og.png` is the link preview image. `public/about.html` and `public/work.html` forward the old URLs to the home page.

## Deploy

Pushing to `master` runs `.github/workflows/ci.yml`, which builds the site and publishes it to GitHub Pages. The public address is set in `app/site.ts`.
