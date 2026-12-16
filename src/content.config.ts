import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    category: z.string().default('Research notes'),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    summary: z.string(),
    type: z.enum(['research', 'technical']),
    period: z.string(),
    tech: z.array(z.string()).default([]),
    github: z.string().optional(), // PLACEHOLDER until a repository exists
    image: z.string().optional(), // path under /public, e.g. /images/projects/menu.png
    order: z.number().default(10),
  }),
});

export const collections = { notes, projects };
