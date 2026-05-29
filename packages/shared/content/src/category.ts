import { z } from 'zod'

import { slugSchema } from './common'

export const categorySchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: slugSchema,
  description: z.string().optional(),
})

export const tagSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: slugSchema,
})

export type Category = z.infer<typeof categorySchema>
export type Tag = z.infer<typeof tagSchema>
