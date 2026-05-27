import { Controller, Get } from '@nestjs/common'

import type { ArticleSummary } from '@gaoge-news/shared-content'

const items: ArticleSummary[] = [
  {
    id: 'article-1',
    title: '在场开篇',
    slug: 'opening-note',
    status: 'published',
    excerpt: '平台启动说明',
    publishedAt: '2026-05-27T09:00:00.000Z',
    author: {
      id: 'author-1',
      name: '编辑部',
    },
  },
  {
    id: 'article-2',
    title: '第一期人物稿',
    slug: 'first-profile',
    status: 'published',
    excerpt: '第一期人物预告',
    publishedAt: '2026-05-27T10:00:00.000Z',
    author: {
      id: 'author-2',
      name: '场记',
    },
  },
]

@Controller('api/articles')
export class ArticleController {
  @Get()
  listArticles() {
    return { items, total: items.length }
  }
}
