import type { ArticleDetail } from '@gaoge-news/shared-content'
import { Badge } from '@gaoge-news/ui'

export const ArticlePageView = ({ article }: { article: ArticleDetail }) => (
  <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-8 px-6 py-12">
    <header className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Badge variant="outline">{article.category.name}</Badge>
        <span className="text-muted-foreground text-sm">
          {article.author.name}
        </span>
      </div>
      <h1 className="text-5xl font-semibold">{article.title}</h1>
      <p className="text-muted-foreground text-lg">{article.excerpt}</p>
    </header>
    <article className="flex flex-col gap-4 text-base leading-7">
      {article.body.length ? (
        article.body.map((node, index) => (
          <p key={index}>{JSON.stringify(node)}</p>
        ))
      ) : (
        <p>正文将在发布后显示。</p>
      )}
    </article>
  </main>
)
