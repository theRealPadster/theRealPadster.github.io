# theRealPadster.github.io

My personal site and portfolio. Built with Astro, hosted on GitHub Pages.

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
├── public/                     favicons, robots.txt
├── src/
│   ├── components/
│   │   ├── home/               home page sections and project cards
│   │   └── projects/           project page header and next project link
│   ├── content/
│   │   ├── client-work/        one Markdown file per project
│   │   └── side-projects/
│   ├── layouts/
│   ├── pages/
│   │   ├── index.astro
│   │   ├── work/[slug].astro       client work, from content/client-work
│   │   └── projects/[slug].astro   side projects, from content/side-projects
│   ├── styles/global.css
│   ├── utils/projects.ts
│   └── content.config.ts       fields for each collection
├── astro.config.mjs
└── package.json
```

Each Markdown file in `src/content/` gets its own page. Which projects show on the home page, and in what order, is set in `src/utils/projects.ts`. The "Next project" links follow the same order.
