import { z } from 'zod'

import { seoSchema, slugSchema } from './common'
import { mediaAssetSchema } from './media'

export const topicSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: slugSchema,
  description: z.string().optional(),
  coverImage: mediaAssetSchema.optional(),
  seo: seoSchema.optional(),
})

export type Topic = z.infer<typeof topicSchema>
