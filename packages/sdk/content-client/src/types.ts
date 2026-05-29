export type BuildArticleListUrlInput = {
  baseUrl: string
  page: number
  pageSize: number
}

export type BuildSlugUrlInput = {
  baseUrl: string
  slug: string
}

export type BuildPreviewArticleUrlInput = BuildSlugUrlInput & {
  token: string
}
