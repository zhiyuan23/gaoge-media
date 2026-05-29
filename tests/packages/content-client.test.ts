import {
  buildArticleDetailUrl,
  buildPreviewArticleUrl,
  ContentClientError,
  createContentClient,
} from '@gaoge-news/sdk-content-client'
import { describe, expect, it, vi } from 'vitest'

const articleResponse = {
  id: 'article-1',
  title: '稿件',
  slug: 'story',
  status: 'published',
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
  body: [],
}

describe('content client', () => {
  it('builds public and preview URLs', () => {
    expect(
      buildArticleDetailUrl({
        baseUrl: 'https://cms.example.com/',
        slug: 'story',
      }),
    ).toBe('https://cms.example.com/api/public/articles/story')

    expect(
      buildPreviewArticleUrl({
        baseUrl: 'https://cms.example.com',
        slug: 'story',
        token: 'secret',
      }),
    ).toBe('https://cms.example.com/api/preview/articles/story?token=secret')
  })

  it('fetches and validates article detail responses', async () => {
    const fetcher = vi.fn(async () => ({
      ok: true,
      status: 200,
      json: async () => articleResponse,
    }))
    const client = createContentClient({
      baseUrl: 'https://cms.example.com',
      fetcher,
    })

    await expect(client.getArticle('story')).resolves.toMatchObject({
      slug: 'story',
      title: '稿件',
    })
    expect(fetcher).toHaveBeenCalledWith(
      'https://cms.example.com/api/public/articles/story',
      expect.objectContaining({ method: 'GET' }),
    )
  })

  it('normalizes CMS and schema errors', async () => {
    const failingClient = createContentClient({
      baseUrl: 'https://cms.example.com',
      fetcher: async () => ({
        ok: false,
        status: 404,
        json: async () => ({ code: 'not_found', message: 'Missing' }),
      }),
    })

    await expect(failingClient.getArticle('missing')).rejects.toMatchObject({
      code: 'not_found',
      status: 404,
    })

    const invalidClient = createContentClient({
      baseUrl: 'https://cms.example.com',
      fetcher: async () => ({
        ok: true,
        status: 200,
        json: async () => ({ slug: 'bad' }),
      }),
    })

    await expect(invalidClient.getArticle('bad')).rejects.toBeInstanceOf(
      ContentClientError,
    )
    await expect(invalidClient.getArticle('bad')).rejects.toMatchObject({
      code: 'schema_mismatch',
    })
  })
})
