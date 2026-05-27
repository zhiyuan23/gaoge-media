import type { BuildArticleListUrlInput } from './types'

export const buildArticleListUrl = ({
  baseUrl,
  page,
  pageSize,
}: BuildArticleListUrlInput) =>
  `${baseUrl}/api/articles?page=${page}&pageSize=${pageSize}`
