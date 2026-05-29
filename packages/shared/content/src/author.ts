import { z } from 'zod'

import { slugSchema } from './common'
import { mediaAssetSchema } from './media'

export const articleAuthorSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: slugSchema,
  avatar: mediaAssetSchema.optional(),
})

export const authorProfileSchema = articleAuthorSchema.extend({
  bio: z.string().optional(),
  socialLinks: z
    .array(
      z.object({
        label: z.string(),
        url: z.string().url(),
      }),
    )
    .optional(),
})

export type ArticleAuthor = z.infer<typeof articleAuthorSchema>
export type AuthorProfile = z.infer<typeof authorProfileSchema>
