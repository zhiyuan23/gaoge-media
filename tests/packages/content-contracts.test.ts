import { describe, expect, it } from 'vitest'

import { articleSummarySchema } from '@gaoge-news/shared-content'
import { buildArticleListUrl } from '@gaoge-news/sdk-content-client'

describe('content contracts', () => {
  it('parses a valid article summary', () => {
    const parsed = articleSummarySchema.parse({
      id: 'article-1',
      title: '在场首篇稿件',
      slug: 'first-story',
      status: 'published',
      excerpt: '稿件摘要',
      publishedAt: '2026-05-27T09:00:00.000Z',
      author: {
        id: 'author-1',
        name: '编辑部',
      },
    })

    expect(parsed.slug).toBe('first-story')
  })

  it('builds the article list URL with pagination params', () => {
    expect(
      buildArticleListUrl({
        baseUrl: 'http://localhost:3001',
        page: 2,
        pageSize: 12,
      }),
    ).toBe('http://localhost:3001/api/articles?page=2&pageSize=12')
  })
})
