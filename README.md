# theRealPadster.github.io

My personal site and portfolio. Built with Astro, hosted on GitHub Pages. Every push to `main` builds and deploys the site (`.github/workflows/deploy.yml`), and the workflow can also be run by hand from the Actions tab.

Uses Node 26 (see `.nvmrc`) and pnpm.

## Commands

Run from the root of the project:

| Command            | Action                                           |
| :----------------- | :----------------------------------------------- |
| `pnpm install`     | Install dependencies                             |
| `pnpm dev`         | Start the dev server at `localhost:4321`         |
| `pnpm build`       | Build the site to `./dist/`                      |
| `pnpm preview`     | Serve the build locally, before deploying        |
| `pnpm astro ...`   | Run CLI commands like `astro add`, `astro check` |

## Structure

```text
/
├── .github/workflows/          deploy to GitHub Pages
├── public/                     favicons, robots.txt
├── src/
│   ├── components/             head, nav, and footer
│   │   ├── home/               home page sections and project cards
│   │   └── projects/           project page header, figures, and next project link
│   ├── content/
│   │   ├── client-work/        one MDX file per project, with its images in a folder beside it
│   │   └── side-projects/
│   ├── layouts/
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   ├── work/[slug].astro       client work, from content/client-work
│   │   ├── projects/[slug].astro   side projects, from content/side-projects
│   │   └── og/[...slug].png.ts     social share images, for home and each project
│   ├── styles/global.css
│   ├── utils/
│   │   ├── links.ts            contact links, for the nav, hero, and footer
│   │   └── projects.ts         project order and URLs
│   └── content.config.ts       fields for each collection
├── astro.config.mjs
└── package.json
```

Each MDX file in `src/content/` gets its own page, and can use the figure components in `src/components/projects/` without importing them. Which projects show on the home page, and in what order, is set in `src/utils/projects.ts`. The "Next project" links follow the same order.
