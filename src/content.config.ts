// 1. Import utilities from `astro:content`
import { defineCollection } from 'astro:content';

// 2. Import loader(s)
import { glob } from 'astro/loaders';

// 3. Import Zod
import { z } from 'astro/zod';

// 4. Define a `loader` and `schema` for each collection
const projectSchema = z.object({
  title: z.string(),
  description: z.string(),
  // tags: z.array(z.string()).optional(),
  stack: z.array(z.string()).optional(),
  startYear: z.coerce.string().regex(/^\d{4}(-\d{2})?$/),
  endYear: z.coerce.string().regex(/^\d{4}(-\d{2})?$/).optional(),
  liveUrl: z.url().optional(),
  // TODO: Add content and images...
});

const clientWork = defineCollection({
  loader: glob({ base: './src/content/client-work', pattern: '**/*.{md,mdx}' }),
  schema: projectSchema.extend({
    role: z.array(z.string()),
  }),
});

const sideProjects = defineCollection({
  loader: glob({ base: './src/content/side-projects', pattern: '**/*.{md,mdx}' }),
  schema: projectSchema.extend({
    highlights: z.array(z.string()),
  }),
});

// 5. Export a single `collections` object to register your collection(s)
export const collections = {
  clientWork,
  sideProjects,
};
