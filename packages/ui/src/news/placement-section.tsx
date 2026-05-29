import type { ArticleSummary } from '@gaoge-news/shared-content'

import { ArticleCard } from './article-card'

export const PlacementSection = ({
  articles,
  title,
}: {
  articles: ArticleSummary[]
  title: string
}) => (
  <section className="flex flex-col gap-4">
    <h2 className="text-2xl font-semibold">{title}</h2>
    <div className="grid gap-4 md:grid-cols-2">
      {articles.map((article) => (
        <ArticleCard article={article} key={article.id} />
      ))}
    </div>
  </section>
)
