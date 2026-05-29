import type { ArticleSummary, Topic } from '@gaoge-news/shared-content'
import { ArticleCard, TopicCard } from '@gaoge-news/ui'

export const HomePage = ({
  articles,
  topics,
}: {
  articles: ArticleSummary[]
  topics: Topic[]
}) => (
  <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-12">
    <section className="flex flex-col gap-4">
      <p className="text-muted-foreground text-sm font-medium uppercase">
        Gaoge News
      </p>
      <h1 className="max-w-3xl text-5xl font-semibold">
        深入现场的新闻、专题与人物写作
      </h1>
      <p className="text-muted-foreground max-w-2xl text-lg">
        面向独立媒体产品线的读者站点，由 Payload CMS 提供内容管理与公开 API。
      </p>
    </section>

    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-semibold">最新稿件</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {articles.map((article) => (
          <ArticleCard article={article} key={article.id} />
        ))}
      </div>
    </section>

    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-semibold">专题</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {topics.map((topic) => (
          <TopicCard key={topic.id} topic={topic} />
        ))}
      </div>
    </section>
  </main>
)
