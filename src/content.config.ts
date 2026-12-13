import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    category: z.enum(['journal', 'technical', 'project-log']).default('journal'),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum(['active', 'shipped', 'idea', 'archived']).default('idea'),
    tech: z.array(z.string()).default([]),
    github: z.string().optional(),
    url: z.string().optional(),
    icon: z.string().optional(),
    featured: z.boolean().default(false),
    highlight: z.boolean().default(false),
    // Slug of the case study in `work` that already covers this project.
    // The home page lists those under Selected work, not in the bench rows.
    caseStudy: z.string().optional(),
    date: z.coerce.date(),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kicker: z.string(),
    role: z.string(),
    year: z.string(),
    tools: z.array(z.string()).default([]),
    cover: z.string(),
    coverAlt: z.string(),
    order: z.number(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  }),
});

const musings = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/musings' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    published: z.boolean().default(true),
  }),
});

export const collections = { blog, projects, work, musings };
