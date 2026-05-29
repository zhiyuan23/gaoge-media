import { z } from 'zod'

export const slugSchema = z.string().min(1)

export const seoSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
})

export const richTextNodeSchema = z.record(z.string(), z.unknown())

export const contentErrorCodeSchema = z.enum([
  'not_found',
  'not_public',
  'cms_unavailable',
  'schema_mismatch',
  'preview_denied',
])

export const contentErrorSchema = z.object({
  code: contentErrorCodeSchema,
  message: z.string(),
})

export type SEO = z.infer<typeof seoSchema>
export type RichTextNode = z.infer<typeof richTextNodeSchema>
export type ContentError = z.infer<typeof contentErrorSchema>
