# To do

## Design

- [x] Try the section headings ("Work" and "Projects") above the projects instead of beside them.
- [x] Rework the project list layout, with some motion. On desktop the right side (text and screenshot) is heavy and the left (just the heading) is nearly empty. The main reference is the horizontal cards on https://sifton.com/, which slide open on hover, but website screenshots don't crop and animate as well as photos, so the idea needs adapting rather than copying.
- [x] Remove the half-size `card` layout, if every card stays full width: the `card` size in `src/utils/projects.ts`, the `.pair` wrapper in `src/pages/index.astro`, and the `.card` styles in `ProjectCard.astro`.
- [ ] [ ] Maybe rename "Work" and "Projects", since the two can read as the same thing. For example, "Client work" and "Side projects", or "Work" and "Side projects". The labels are in `src/components/Nav.astro`, `src/pages/index.astro`, and `src/utils/projects.ts`.
- [ ] Once there are real screenshots, morph the card's screenshot into the project page's cover too, alongside the title's view transition.


## Content

- [x] A Gridsmith cover image, to replace the "Screenshots coming soon" placeholder.
- [ ] A designed "Experience" page instead of a PDF résumé: roles, dates, and highlights, with no phone or email. Point the hero's LinkedIn button (or a nav link) at it, and add it to `src/utils/links.ts` so the footer picks it up.

## Build

- [ ] Month formatting for dates. `projectYears()` only prints years.

## Hosting

- [ ] Move the site to isaacmaier.ca: DNS on Cloudflare (DNS-only records pointing at GitHub Pages), the custom domain in the Pages settings, and `site` in `astro.config.mjs`.
- [ ] Add Cloudflare Web Analytics (free, a script tag in `BaseHead.astro`).
- [ ] Maybe a "Source on GitHub" link next to the copyright. 
