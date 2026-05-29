import type {
  ArticleDetail,
  ArticleSummary,
  Category,
  ContentError,
} from '@gaoge-news/shared-content'

type PayloadDocument = Record<string, unknown>

const getRelatedId = (value: unknown): string =>
  typeof value === 'object' && value !== null && 'id' in value
    ? String(value.id)
    : String(value ?? '')

const getRelatedText = (value: unknown, key: string, fallback = ''): string =>
  typeof value === 'object' && value !== null && key in value
    ? String((value as PayloadDocument)[key] ?? fallback)
    : fallback

export const buildPublishedWhere = () => ({
  status: {
    equals: 'published',
  },
})

export const assertPreviewToken = (
  token: string | null,
  expected: string,
): boolean => Boolean(expected && token === expected)

export const assertRevalidationToken = (
  token: string | null,
  expected: string,
): boolean => Boolean(expected && token === expected)

export const toContentError = (code: ContentError['code']): ContentError => {
  const messages: Record<ContentError['code'], string> = {
    cms_unavailable: 'CMS service is unavailable',
    not_found: 'Content not found',
    not_public: 'Content is not public',
    preview_denied: 'Preview token is invalid',
    schema_mismatch: 'Content response schema mismatch',
  }

  return {
    code,
    message: messages[code],
  }
}

export const toCategory = (doc: PayloadDocument): Category => ({
  id: String(doc.id),
  name: String(doc.name ?? ''),
  slug: String(doc.slug ?? ''),
  description:
    typeof doc.description === 'string' ? doc.description : undefined,
})

const toAuthor = (value: unknown) => ({
  id: getRelatedId(value),
  name: getRelatedText(value, 'name'),
  slug: getRelatedText(value, 'slug'),
})

export const toArticleSummary = (doc: PayloadDocument): ArticleSummary => ({
  id: String(doc.id),
  title: String(doc.title ?? ''),
  slug: String(doc.slug ?? ''),
  status:
    doc.status === 'review' || doc.status === 'draft'
      ? doc.status
      : 'published',
  excerpt: String(doc.excerpt ?? ''),
  publishedAt:
    typeof doc.publishedAt === 'string'
      ? doc.publishedAt
      : new Date().toISOString(),
  author: toAuthor(doc.author),
  category:
    typeof doc.category === 'object' && doc.category !== null
      ? toCategory(doc.category as PayloadDocument)
      : undefined,
  tags: [],
  topics: [],
})

export const toArticleDetail = (doc: PayloadDocument): ArticleDetail => ({
  ...toArticleSummary(doc),
  category:
    typeof doc.category === 'object' && doc.category !== null
      ? toCategory(doc.category as PayloadDocument)
      : { id: '', name: '', slug: '' },
  body: Array.isArray(doc.body) ? doc.body : [],
})
