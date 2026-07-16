import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lessonsCollection = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lessons' }),
  schema: z.object({
    id: z.string(),
    slug: z.string(),
    title: z.string(),
    level: z.enum(['beginner', 'intermediate', 'advanced']),
    estimatedMinutes: z.number(),
    prerequisites: z.array(z.string()).default([]),
    relatedLessons: z.array(z.string()).default([]),
  }),
});

export const collections = {
  lessons: lessonsCollection,
};
