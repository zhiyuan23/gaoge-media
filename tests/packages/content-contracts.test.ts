import { buildArticleListUrl } from '@gaoge-news/sdk-content-client'
import {
  articleDetailSchema,
  articleStatusSchema,
  authorProfileSchema,
  categorySchema,
  contentErrorSchema,
  mediaAssetSchema,
  paginatedArticlesSchema,
  tagSchema,
  topicSchema,
} from '@gaoge-news/shared-content'
import { describe, expect, it } from 'vitest'

describe('content contracts', () => {
  it('parses article workflow statuses', () => {
    expect(articleStatusSchema.options).toEqual([
      'draft',
      'review',
      'published',
    ])
  })

  it('parses a valid public article detail', () => {
    const parsed = articleDetailSchema.parse({
      id: 'article-1',
      title: '在场首篇稿件',
      slug: 'first-story',
      status: 'published',
      excerpt: '稿件摘要',
      publishedAt: '2026-05-27T09:00:00.000Z',
      coverImage: {
        id: 'media-1',
        alt: '现场图片',
        url: 'https://cdn.example.com/cover.jpg',
        width: 1200,
        height: 800,
      },
      author: {
        id: 'author-1',
        name: '编辑部',
        slug: 'editors',
      },
      category: {
        id: 'category-1',
        name: '现场',
        slug: 'scene',
      },
      tags: [{ id: 'tag-1', name: '深度', slug: 'depth' }],
      topics: [{ id: 'topic-1', title: '城市观察', slug: 'city' }],
      body: [{ type: 'paragraph', children: [{ text: '正文' }] }],
      seo: {
        title: 'SEO 标题',
        description: 'SEO 描述',
      },
    })

    expect(parsed.slug).toBe('first-story')
    expect(parsed.status).toBe('published')
  })

  it('parses taxonomy, author, media, pagination, and safe errors', () => {
    expect(
      categorySchema.parse({ id: 'c1', name: '新闻', slug: 'news' }).slug,
    ).toBe('news')
    expect(
      tagSchema.parse({ id: 't1', name: '人物', slug: 'profile' }).slug,
    ).toBe('profile')
    expect(
      authorProfileSchema.parse({
        id: 'a1',
        name: '场记',
        slug: 'reporter',
        bio: '作者简介',
      }).slug,
    ).toBe('reporter')
    expect(
      topicSchema.parse({
        id: 'topic-1',
        title: '专题',
        slug: 'feature',
        description: '专题说明',
      }).slug,
    ).toBe('feature')
    expect(
      mediaAssetSchema.parse({
        id: 'media-1',
        alt: '图片',
        url: 'https://cdn.example.com/image.jpg',
      }).url,
    ).toContain('image.jpg')
    expect(
      paginatedArticlesSchema.parse({
        items: [],
        total: 0,
        page: 1,
        pageSize: 12,
        totalPages: 0,
      }).pageSize,
    ).toBe(12)
    expect(
      contentErrorSchema.parse({
        code: 'not_found',
        message: 'Content not found',
      }).code,
    ).toBe('not_found')
  })

  it('builds the article list URL with pagination params', () => {
    expect(
      buildArticleListUrl({
        baseUrl: 'http://localhost:3001',
        page: 2,
        pageSize: 12,
      }),
    ).toBe('http://localhost:3001/api/public/articles?page=2&pageSize=12')
  })
})
