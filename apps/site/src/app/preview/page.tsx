import { ArticlePageView } from '@/features/article/article-page-view'
import { PreviewFailure } from '@/features/preview/preview-failure'
import { getContentClient } from '@/lib/content-client'

export const dynamic = 'force-dynamic'

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string }>
}) {
  const { slug } = await searchParams

  if (!slug) {
    return <PreviewFailure />
  }

  try {
    const article = await getContentClient().previewArticle(slug)

    return <ArticlePageView article={article} />
  } catch {
    return <PreviewFailure />
  }
}
