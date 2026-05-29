import { getContentClient } from '@/lib/content-client'

export const dynamic = 'force-dynamic'

export const GET = async () => {
  const siteUrl = process.env.SITE_URL ?? 'http://localhost:3100'
  const articles = await getContentClient().listArticles({
    page: 1,
    pageSize: 100,
  })
  const urls = articles.items
    .map(
      (article) => `<url><loc>${siteUrl}/articles/${article.slug}</loc></url>`,
    )
    .join('')

  return new Response(`<?xml version="1.0"?><urlset>${urls}</urlset>`, {
    headers: {
      'content-type': 'application/xml; charset=utf-8',
    },
  })
}
