import { z } from 'zod'

import { articleAuthorSchema } from './author'
import { categorySchema, tagSchema } from './category'
import { richTextNodeSchema, seoSchema, slugSchema } from './common'
import { mediaAssetSchema } from './media'
import { topicSchema } from './topic'

export const articleStatusSchema = z.enum(['draft', 'review', 'published'])

export const articleSummarySchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: slugSchema,
  status: articleStatusSchema,
  excerpt: z.string(),
  publishedAt: z.string().datetime(),
  author: articleAuthorSchema,
  category: categorySchema.optional(),
  coverImage: mediaAssetSchema.optional(),
  tags: z.array(tagSchema).default([]),
  topics: z.array(topicSchema).default([]),
})

export const articleDetailSchema = articleSummarySchema.extend({
  category: categorySchema,
  coverImage: mediaAssetSchema.optional(),
  body: z.array(richTextNodeSchema),
  seo: seoSchema.optional(),
})

export const paginatedArticlesSchema = z.object({
  items: z.array(articleSummarySchema),
  total: z.number().int().nonnegative(),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
  totalPages: z.number().int().nonnegative(),
})

export type ArticleStatus = z.infer<typeof articleStatusSchema>
export type ArticleSummary = z.infer<typeof articleSummarySchema>
export type ArticleDetail = z.infer<typeof articleDetailSchema>
export type PaginatedArticles = z.infer<typeof paginatedArticlesSchema>
