import type { Person, Thing, WithContext } from 'schema-dts';
import { links } from '@utils/links';
import { me } from '@utils/site';

/**
 * A page's structured data: any schema.org object. schema-dts's Thing also includes enumeration
 * values, which are strings, and those can't be spread to add the page's url.
 */
export type PageSchema = WithContext<Exclude<Thing, string>>;

/**
 * Me, for structured data (schema.org JSON-LD): the subject of the home page, and the author of
 * each project page. Each page includes the whole Person, since Google only reads what's on the
 * page, and the shared @id tells search engines they're all the same person.
 */
export function person(site: URL | undefined): Person {
  // Astro.site is undefined if astro.config.mjs has no `site`, and the addresses below need it.
  if (!site) {
    throw new Error('Structured data needs the site address: set `site` in astro.config.mjs.');
  }
  return {
    '@type': 'Person',
    // A fixed address for "me" on this site, not a page.
    '@id': new URL('/#person', site).href,
    name: me.name,
    jobTitle: me.jobTitle,
    url: new URL('/', site).href,
    sameAs: [links.linkedin.href, links.github.href],
  };
}
