import type { ArticleSummary } from '@gaoge-news/shared-content'
import { ArticleCard } from '@gaoge-news/ui'

export const ListingPageView = ({
  articles,
  description,
  title,
}: {
  articles: ArticleSummary[]
  description?: string
  title: string
}) => (
  <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 py-12">
    <header className="flex flex-col gap-3">
      <h1 className="text-4xl font-semibold">{title}</h1>
      {description ? (
        <p className="text-muted-foreground max-w-2xl">{description}</p>
      ) : null}
    </header>
    <section className="grid gap-4 md:grid-cols-2">
      {articles.map((article) => (
        <ArticleCard article={article} key={article.id} />
      ))}
    </section>
  </main>
)
