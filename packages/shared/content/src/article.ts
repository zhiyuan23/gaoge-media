import { z } from 'zod'

export const articleAuthorSchema = z.object({
  id: z.string(),
  name: z.string(),
})

export const articleSummarySchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  status: z.enum(['draft', 'published']),
  excerpt: z.string(),
  publishedAt: z.string().datetime(),
  author: articleAuthorSchema,
})

export type ArticleSummary = z.infer<typeof articleSummarySchema>
