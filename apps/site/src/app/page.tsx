import { HomePage } from '@/features/home/home-page'
import { getContentClient } from '@/lib/content-client'

export const dynamic = 'force-dynamic'

const fallbackTopics = [
  {
    id: 'topic-bootstrap',
    title: '平台启动',
    slug: 'platform',
    description: 'CMS 接入前的默认专题入口。',
  },
]

export default async function Page() {
  const client = getContentClient()

  try {
    const articles = await client.listArticles({ page: 1, pageSize: 8 })

    return <HomePage articles={articles.items} topics={fallbackTopics} />
  } catch {
    return <HomePage articles={[]} topics={fallbackTopics} />
  }
}
