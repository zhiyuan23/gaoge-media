import { ListingPageView } from '@/features/listing/listing-page-view'
import { getContentClient } from '@/lib/content-client'

export const dynamic = 'force-dynamic'

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const articles = await getContentClient().listArticles({
    page: 1,
    pageSize: 12,
  })

  return (
    <ListingPageView
      articles={articles.items}
      description="专题聚合与人工编排稿件。"
      title={slug}
    />
  )
}
