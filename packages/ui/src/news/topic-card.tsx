import type { Topic } from '@gaoge-news/shared-content'

import { Card, CardContent, CardHeader, CardTitle } from '../components/card'

export const TopicCard = ({ topic }: { topic: Topic }) => (
  <Card>
    <CardHeader>
      <CardTitle>
        <a href={`/topics/${topic.slug}`}>{topic.title}</a>
      </CardTitle>
    </CardHeader>
    {topic.description ? (
      <CardContent>
        <p className="text-muted-foreground text-sm">{topic.description}</p>
      </CardContent>
    ) : null}
  </Card>
)
