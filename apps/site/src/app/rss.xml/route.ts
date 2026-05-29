import { getContentClient } from '@/lib/content-client'

export const dynamic = 'force-dynamic'

export const GET = async () => {
  const articles = await getContentClient().listArticles({
    page: 1,
    pageSize: 20,
  })
  const items = articles.items
    .map(
      (article) =>
        `<item><title>${article.title}</title><link>${process.env.SITE_URL ?? 'http://localhost:3100'}/articles/${article.slug}</link><description>${article.excerpt}</description></item>`,
    )
    .join('')

  return new Response(
    `<?xml version="1.0"?><rss version="2.0"><channel>${items}</channel></rss>`,
    {
      headers: {
        'content-type': 'application/rss+xml; charset=utf-8',
      },
    },
  )
}
