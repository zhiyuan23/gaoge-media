import type { ArticleSummary } from '@gaoge-news/shared-content'

import { Badge } from '../components/badge'
import { Card, CardContent, CardHeader, CardTitle } from '../components/card'

export const ArticleCard = ({ article }: { article: ArticleSummary }) => (
  <Card>
    <CardHeader>
      <div className="flex items-center gap-2">
        <Badge variant="outline">{article.status}</Badge>
        <span className="text-muted-foreground text-sm">
          {article.author.name}
        </span>
      </div>
      <CardTitle>
        <a href={`/articles/${article.slug}`}>{article.title}</a>
      </CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-muted-foreground text-sm">{article.excerpt}</p>
    </CardContent>
  </Card>
)
