import type { AuthorProfile } from '@gaoge-news/shared-content'

import { Card, CardContent, CardHeader, CardTitle } from '../components/card'

export const AuthorCard = ({ author }: { author: AuthorProfile }) => (
  <Card>
    <CardHeader>
      <CardTitle>
        <a href={`/authors/${author.slug}`}>{author.name}</a>
      </CardTitle>
    </CardHeader>
    {author.bio ? (
      <CardContent>
        <p className="text-muted-foreground text-sm">{author.bio}</p>
      </CardContent>
    ) : null}
  </Card>
)
