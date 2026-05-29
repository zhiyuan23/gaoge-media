import { describe, expect, it } from 'vitest'

import {
  assertPreviewToken,
  assertRevalidationToken,
  buildPublishedWhere,
  toContentError,
} from '../../apps/cms/src/lib/public-content'

describe('cms public content helpers', () => {
  it('filters public article queries to published content', () => {
    expect(buildPublishedWhere()).toEqual({
      status: {
        equals: 'published',
      },
    })
  })

  it('checks preview and revalidation secrets', () => {
    expect(assertPreviewToken('secret', 'secret')).toBe(true)
    expect(assertPreviewToken('bad', 'secret')).toBe(false)
    expect(assertRevalidationToken('secret', 'secret')).toBe(true)
    expect(assertRevalidationToken(null, 'secret')).toBe(false)
  })

  it('returns safe public errors', () => {
    expect(toContentError('not_found')).toEqual({
      code: 'not_found',
      message: 'Content not found',
    })
    expect(toContentError('preview_denied')).toEqual({
      code: 'preview_denied',
      message: 'Preview token is invalid',
    })
  })
})
