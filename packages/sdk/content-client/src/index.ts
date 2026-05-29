import {
  articleDetailSchema,
  paginatedArticlesSchema,
} from '@gaoge-news/shared-content'

import { ContentClientError } from './errors'
import { type Fetcher, requestJson } from './request'
import type {
  BuildArticleListUrlInput,
  BuildPreviewArticleUrlInput,
  BuildSlugUrlInput,
} from './types'

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, '')

const encodePath = (value: string) => encodeURIComponent(value)

export const buildArticleListUrl = ({
  baseUrl,
  page,
  pageSize,
}: BuildArticleListUrlInput) =>
  `${trimTrailingSlash(baseUrl)}/api/public/articles?page=${page}&pageSize=${pageSize}`

export const buildArticleDetailUrl = ({ baseUrl, slug }: BuildSlugUrlInput) =>
  `${trimTrailingSlash(baseUrl)}/api/public/articles/${encodePath(slug)}`

export const buildCategoryArticlesUrl = ({
  baseUrl,
  slug,
}: BuildSlugUrlInput) =>
  `${trimTrailingSlash(baseUrl)}/api/public/categories/${encodePath(slug)}`

export const buildTopicUrl = ({ baseUrl, slug }: BuildSlugUrlInput) =>
  `${trimTrailingSlash(baseUrl)}/api/public/topics/${encodePath(slug)}`

export const buildAuthorUrl = ({ baseUrl, slug }: BuildSlugUrlInput) =>
  `${trimTrailingSlash(baseUrl)}/api/public/authors/${encodePath(slug)}`

export const buildPreviewArticleUrl = ({
  baseUrl,
  slug,
  token,
}: BuildPreviewArticleUrlInput) => {
  const url = new URL(
    `${trimTrailingSlash(baseUrl)}/api/preview/articles/${encodePath(slug)}`,
  )
  url.searchParams.set('token', token)

  return url.toString()
}

export const createContentClient = ({
  baseUrl,
  fetcher = fetch,
  previewSecret,
}: {
  baseUrl: string
  fetcher?: Fetcher
  previewSecret?: string
}) => ({
  listArticles: ({ page = 1, pageSize = 12 } = {}) =>
    requestJson({
      fetcher,
      schema: paginatedArticlesSchema,
      url: buildArticleListUrl({ baseUrl, page, pageSize }),
    }),
  getArticle: (slug: string) =>
    requestJson({
      fetcher,
      schema: articleDetailSchema,
      url: buildArticleDetailUrl({ baseUrl, slug }),
    }),
  previewArticle: (slug: string) => {
    if (!previewSecret) {
      throw new ContentClientError({
        code: 'preview_denied',
        message: 'Preview token is not configured',
      })
    }

    return requestJson({
      fetcher,
      schema: articleDetailSchema,
      url: buildPreviewArticleUrl({ baseUrl, slug, token: previewSecret }),
    })
  },
})

export { ContentClientError }
export type { Fetcher }
