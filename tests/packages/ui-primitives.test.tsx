import {
  ArticleCard,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Separator,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TopicCard,
} from '@gaoge-news/ui'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

describe('ui package', () => {
  it('renders button and card primitives', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>在场编辑台</CardTitle>
        </CardHeader>
        <CardContent>
          <Button>发布稿件</Button>
        </CardContent>
      </Card>,
    )

    expect(screen.getByText('在场编辑台')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '发布稿件' })).toBeInTheDocument()
  })

  it('renders status, separator, skeleton, and tabs primitives', () => {
    render(
      <div>
        <Badge>已发布</Badge>
        <Separator />
        <Skeleton aria-label="加载中" />
        <Tabs defaultValue="latest">
          <TabsList>
            <TabsTrigger value="latest">最新</TabsTrigger>
            <TabsTrigger value="featured">推荐</TabsTrigger>
          </TabsList>
          <TabsContent value="latest">最新内容</TabsContent>
          <TabsContent value="featured">推荐内容</TabsContent>
        </Tabs>
      </div>,
    )

    expect(screen.getByText('已发布')).toBeInTheDocument()
    expect(screen.getByLabelText('加载中')).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: '最新' })).toBeInTheDocument()
  })

  it('renders news cards from shared DTO shapes', () => {
    render(
      <div>
        <ArticleCard
          article={{
            id: 'article-1',
            title: '现场稿件',
            slug: 'story',
            status: 'published',
            excerpt: '摘要',
            publishedAt: '2026-05-27T09:00:00.000Z',
            author: {
              id: 'author-1',
              name: '编辑部',
              slug: 'editors',
            },
            tags: [],
            topics: [],
          }}
        />
        <TopicCard
          topic={{
            id: 'topic-1',
            title: '城市专题',
            slug: 'city',
            description: '专题说明',
          }}
        />
      </div>,
    )

    expect(screen.getByRole('link', { name: '现场稿件' })).toHaveAttribute(
      'href',
      '/articles/story',
    )
    expect(screen.getByRole('link', { name: '城市专题' })).toHaveAttribute(
      'href',
      '/topics/city',
    )
  })
})
