import type { CollectionEntry } from 'astro:content';

type Project = CollectionEntry<'clientWork' | 'sideProjects'>;

const collections = {
  clientWork: {
    // base must match the collection's folder in src/pages/,
    // and url must match its HomeSection id in index.astro.
    base: '/client-work',
    label: 'Client work',
    url: '/#client-work',
    tagsLabel: 'Role',
  },
  sideProjects: {
    base: '/side-projects',
    label: 'Side projects',
    url: '/#side-projects',
    tagsLabel: 'Highlights',
  },
};

export function projectUrl(project: Project) {
  return `${collections[project.collection].base}/${project.id}`;
}

export function projectSection(project: Project) {
  return collections[project.collection].label;
}

/** The project's section on the home page, such as /#side-projects. */
export function projectSectionUrl(project: Project) {
  return collections[project.collection].url;
}

/** The short line above the title: a client project's role, or a side project's highlights. */
export function projectTags(project: Project) {
  return project.collection === 'clientWork' ? project.data.role : project.data.highlights;
}

/** What projectTags is called in the project header: "Role" or "Highlights". */
export function projectTagsLabel(project: Project) {
  return collections[project.collection].tagsLabel;
}

/** The project's dates, such as "2023–2025", or "2023–Present" while it's ongoing. */
export function projectYears(project: Project) {
  return `${project.data.startYear}–${project.data.endYear ?? 'Present'}`;
}

/** Link text that names where liveUrl goes: GitHub, npm, or a regular site. */
export function liveUrlLabel(url: string) {
  const host = new URL(url).hostname.replace(/^www\./, '');
  if (host === 'github.com') return 'View on GitHub';
  if (host === 'npmjs.com') return 'View on npm';
  return 'Visit site';
}
