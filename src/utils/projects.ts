import type { CollectionEntry } from 'astro:content';

type Project = CollectionEntry<'clientWork' | 'sideProjects'>;

const collections = {
  clientWork: {
    // base must match the collection's folder in src/pages/,
    // and url must match its HomeSection id in index.astro.
    base: '/client-work',
    label: 'Client work',
    url: '/#client-work',
  },
  sideProjects: {
    base: '/side-projects',
    label: 'Side projects',
    url: '/#side-projects',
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
