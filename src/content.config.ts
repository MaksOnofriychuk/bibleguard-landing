import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Legal and help pages, one Markdown file per language: src/content/pages/<lang>/<slug>.md.
// The glob loader lower-cases ids, so pt-BR/privacy.md becomes "pt-br/privacy" (see pageId()).
const pages = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
    // Drafts are served (the store listings need the URLs) but kept out of search engines.
    draft: z.boolean().default(false),
  }),
});

export const collections = { pages };
