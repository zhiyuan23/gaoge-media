import { getPayload } from 'payload'

import { buildPublishedWhere, toArticleSummary } from '@/lib/public-content'
import config from '@/payload.config'

export const GET = async () => {
  const payload = await getPayload({ config })
  const articles = await payload.find({
    collection: 'articles',
    depth: 2,
    limit: 8,
    where: buildPublishedWhere(),
  })

  return Response.json({
    articles: articles.docs.map((doc) => toArticleSummary(doc)),
    topics: [],
  })
}
