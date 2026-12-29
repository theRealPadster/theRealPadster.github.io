import { getEntry, type CollectionEntry } from 'astro:content';

type Project = CollectionEntry<'clientWork' | 'sideProjects'>;
type CollectionName = Project['collection'];

interface CollectionConfig {
  /** Must match the collection's folder in src/pages/. */
  base: string;
  label: string;
  /** Must match the collection's HomeSection id in index.astro. */
  url: string;
  /** What projectTags is called in the project header. */
  tagsLabel: string;
  /**
   * The ids of the projects, in the order they appear on the home page and for "Next project".
   * Every project with a page must be listed here, or the build fails.
   */
  projects: string[];
}

const collections: Record<CollectionName, CollectionConfig> = {
  clientWork: {
    base: '/work',
    label: 'Work',
    url: '/#work',
    tagsLabel: 'Role',
    projects: [
      'millbank-hardware',
      'rotorcrew',
      'crown-verity',
      'raffi-jewellers',
    ],
  },
  sideProjects: {
    base: '/projects',
    label: 'Projects',
    url: '/#projects',
    tagsLabel: 'Highlights',
    projects: [
      'spicetify-marketplace',
      'gridsmith',
      'diffbot-api-node',
    ],
  },
};

/** A collection's project ids, in home page order. */
export function homeProjects(collection: CollectionName) {
  return collections[collection].projects;
}

/** The project after this one in its collection's order, wrapping around to the first. */
export async function nextProject(project: Project) {
  const list = collections[project.collection].projects;
  const index = list.indexOf(project.id);
  if (index === -1) {
    throw new Error(`"${project.id}" isn't in the ${project.collection} list in src/utils/projects.ts`);
  }
  const nextId = list[(index + 1) % list.length];
  const next = await getEntry(project.collection, nextId);
  if (!next) throw new Error(`No ${project.collection} entry with id "${nextId}"`);
  return next;
}

export function projectUrl(project: Project) {
  return `${collections[project.collection].base}/${project.id}`;
}

/** The project's share image, built by src/pages/og/[...slug].png.ts at the same path as its page. */
export function projectOgImage(project: Project) {
  return `/og${projectUrl(project)}.png`;
}

export function projectSection(project: Project) {
  return collections[project.collection].label;
}

/** The project's section on the home page, such as /#projects. */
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

/**
 * The view-transition-name shared by a project's card title and its page title,
 * so the browser morphs one into the other. Includes the collection, since two
 * collections could in theory reuse an id.
 */
export function projectTitleTransition(project: Project) {
  return `view-transition-name: title-${project.collection}-${project.id}`;
}

/** The same for a project's card screenshot and its page's cover. */
export function projectCoverTransition(project: Project) {
  return `view-transition-name: cover-${project.collection}-${project.id}`;
}

/** Link text that names where liveUrl goes: GitHub, npm, or a regular site. */
export function liveUrlLabel(url: string) {
  const host = new URL(url).hostname.replace(/^www\./, '');
  if (host === 'github.com') return 'View on GitHub';
  if (host === 'npmjs.com') return 'View on npm';
  return 'Visit site';
}
