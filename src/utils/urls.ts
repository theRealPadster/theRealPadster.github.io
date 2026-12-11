import type { CollectionEntry } from 'astro:content';

// Each must match its folder in src/pages/.
const bases = {
  clientWork: '/client-work',
  sideProjects: '/side-projects',
};

export function projectUrl(project: CollectionEntry<'clientWork' | 'sideProjects'>) {
  return `${bases[project.collection]}/${project.id}`;
}
