// Blog posts live in src/content/blog/ as Markdown files.
// Each file's frontmatter is checked against the schema below at build time.
// Files starting with an underscore (like _template.md) are ignored.
import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    /** One-line summary, used for the page's description. */
    description: z.string().optional(),
    /** Topic chips; the blog page shows a filter once any post has tags. */
    tags: z.array(z.string()).default([]),
    /** Defaults to just you. Your name is shown in bold. */
    authors: z.array(z.string()).optional(),
    /** Written somewhere else? Link to it here and leave the body empty. */
    href: z.url().optional(),
    /** Where an external post was published, e.g. "Medium". */
    venue: z.string().optional(),
    /** Drafts show while running `npm run dev` but are left out of the built site. */
    draft: z.boolean().default(false),
  }),
})

export const collections = { blog }
