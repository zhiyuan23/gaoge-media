import { getPayload } from 'payload'

import { buildPublishedWhere, toArticleSummary } from '@/lib/public-content'
import config from '@/payload.config'

export const GET = async (
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) => {
  const { slug } = await params
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'articles',
    depth: 2,
    limit: 12,
    where: {
      and: [
        buildPublishedWhere(),
        {
          'category.slug': {
            equals: slug,
          },
        },
      ],
    },
  })

  return Response.json({
    items: result.docs.map((doc) => toArticleSummary(doc)),
    page: result.page ?? 1,
    pageSize: result.limit,
    total: result.totalDocs,
    totalPages: result.totalPages,
  })
}
