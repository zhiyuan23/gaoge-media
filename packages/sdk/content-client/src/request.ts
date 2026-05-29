import { contentErrorSchema } from '@gaoge-news/shared-content'
import { type z } from 'zod'

import { ContentClientError } from './errors'

export type Fetcher = (
  input: string,
  init?: RequestInit,
) => Promise<{
  ok: boolean
  status: number
  json: () => Promise<unknown>
}>

export const requestJson = async <Schema extends z.ZodTypeAny>({
  fetcher,
  schema,
  url,
}: {
  fetcher: Fetcher
  schema: Schema
  url: string
}): Promise<z.infer<Schema>> => {
  let response: Awaited<ReturnType<Fetcher>>

  try {
    response = await fetcher(url, { method: 'GET' })
  } catch {
    throw new ContentClientError({
      code: 'cms_unavailable',
      message: 'CMS service is unavailable',
    })
  }

  const payload = await response.json()

  if (!response.ok) {
    const parsed = contentErrorSchema.safeParse(payload)

    throw new ContentClientError({
      code: parsed.success ? parsed.data.code : 'cms_unavailable',
      message: parsed.success ? parsed.data.message : 'CMS request failed',
      status: response.status,
    })
  }

  const parsed = schema.safeParse(payload)

  if (!parsed.success) {
    throw new ContentClientError({
      code: 'schema_mismatch',
      message: 'CMS response schema mismatch',
      status: response.status,
    })
  }

  return parsed.data
}
