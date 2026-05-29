import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ArticlePageView } from '../../apps/site/src/features/article/article-page-view'
import { ListingPageView } from '../../apps/site/src/features/listing/listing-page-view'
import { PreviewFailure } from '../../apps/site/src/features/preview/preview-failure'

const article = {
  id: 'article-1',
  title: '现场稿件',
  slug: 'story',
  status: 'published' as const,
  excerpt: '摘要',
  publishedAt: '2026-05-27T09:00:00.000Z',
  author: {
    id: 'author-1',
    name: '编辑部',
    slug: 'editors',
  },
  category: {
    id: 'category-1',
    name: '新闻',
    slug: 'news',
  },
  tags: [],
  topics: [],
  body: [{ type: 'paragraph', children: [{ text: '正文' }] }],
}

describe('site route views', () => {
  it('renders an article detail view', () => {
    render(<ArticlePageView article={article} />)

    expect(
      screen.getByRole('heading', { name: '现场稿件' }),
    ).toBeInTheDocument()
    expect(screen.getByText('编辑部')).toBeInTheDocument()
  })

  it('renders listing pages for categories, topics, and authors', () => {
    render(
      <ListingPageView
        articles={[article]}
        description="列表说明"
        title="新闻"
      />,
    )

    expect(screen.getByRole('heading', { name: '新闻' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '现场稿件' })).toHaveAttribute(
      'href',
      '/articles/story',
    )
  })

  it('renders a safe preview failure state', () => {
    render(<PreviewFailure />)

    expect(screen.getByText('预览不可用')).toBeInTheDocument()
  })
})
