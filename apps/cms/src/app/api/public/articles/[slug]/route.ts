import { getPayload } from 'payload'

import {
  buildPublishedWhere,
  toArticleDetail,
  toContentError,
} from '@/lib/public-content'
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
    limit: 1,
    where: {
      and: [
        buildPublishedWhere(),
        {
          slug: {
            equals: slug,
          },
        },
      ],
    },
  })
  const doc = result.docs[0]

  if (!doc) {
    return Response.json(toContentError('not_found'), { status: 404 })
  }

  return Response.json(toArticleDetail(doc))
}
