import { getPayload } from 'payload'

import {
  assertPreviewToken,
  toArticleDetail,
  toContentError,
} from '@/lib/public-content'
import config from '@/payload.config'

export const GET = async (
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) => {
  const url = new URL(request.url)

  if (
    !assertPreviewToken(
      url.searchParams.get('token'),
      process.env.PREVIEW_SECRET ?? '',
    )
  ) {
    return Response.json(toContentError('preview_denied'), { status: 401 })
  }

  const { slug } = await params
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'articles',
    depth: 2,
    limit: 1,
    where: {
      slug: {
        equals: slug,
      },
    },
  })
  const doc = result.docs[0]

  if (!doc) {
    return Response.json(toContentError('not_found'), { status: 404 })
  }

  return Response.json(toArticleDetail(doc))
}
