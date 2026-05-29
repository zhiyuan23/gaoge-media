import { ArticlePageView } from '@/features/article/article-page-view'
import { getContentClient } from '@/lib/content-client'

export const dynamic = 'force-dynamic'

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = await getContentClient().getArticle(slug)

  return <ArticlePageView article={article} />
}
