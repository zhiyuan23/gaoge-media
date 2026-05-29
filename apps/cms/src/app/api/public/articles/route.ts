import { getPayload } from 'payload'

import { buildPublishedWhere, toArticleSummary } from '@/lib/public-content'
import config from '@/payload.config'

export const GET = async (request: Request) => {
  const url = new URL(request.url)
  const page = Number(url.searchParams.get('page') ?? 1)
  const pageSize = Number(url.searchParams.get('pageSize') ?? 12)
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'articles',
    depth: 2,
    limit: pageSize,
    page,
    where: buildPublishedWhere(),
  })

  return Response.json({
    items: result.docs.map((doc) => toArticleSummary(doc)),
    page: result.page ?? page,
    pageSize: result.limit,
    total: result.totalDocs,
    totalPages: result.totalPages,
  })
}
