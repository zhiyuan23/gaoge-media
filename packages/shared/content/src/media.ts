import { z } from 'zod'

export const mediaAssetSchema = z.object({
  id: z.string(),
  alt: z.string(),
  url: z.string().url(),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
})

export type MediaAsset = z.infer<typeof mediaAssetSchema>
