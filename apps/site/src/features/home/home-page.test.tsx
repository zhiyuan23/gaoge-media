import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { HomePage } from './home-page'

describe('HomePage', () => {
  it('renders the news homepage sections from CMS data', () => {
    render(
      <HomePage
        articles={[
          {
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
          },
        ]}
        topics={[
          {
            id: 'topic-1',
            title: '城市专题',
            slug: 'city',
            description: '专题说明',
          },
        ]}
      />,
    )

    expect(screen.getByText('Gaoge News')).toBeInTheDocument()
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
