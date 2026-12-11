import type { CollectionEntry } from 'astro:content';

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

export function projectUrl(project: CollectionEntry<'clientWork' | 'sideProjects'>) {
  return `${collections[project.collection].base}/${project.id}`;
}

export function projectSection(project: CollectionEntry<'clientWork' | 'sideProjects'>) {
  return collections[project.collection].label;
}

/** The project's section on the home page, such as /#side-projects. */
export function projectSectionUrl(project: CollectionEntry<'clientWork' | 'sideProjects'>) {
  return collections[project.collection].url;
}
