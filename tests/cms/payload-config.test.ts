import type { Config } from 'payload'
import { beforeAll, describe, expect, it } from 'vitest'

import {
  getCmsAllowedOrigins,
  getCmsConfiguredOrigins,
  getCmsServerURL,
  getRequiredCmsEnvValue,
  requiredCmsEnvKeys,
} from '../../apps/cms/src/lib/env'
let payloadConfig: Config
let collectionSlugs: string[] | undefined

beforeAll(async () => {
  process.env.DATABASE_URL ??= 'postgresql://localhost:5432/gaoge_news'

  const module = await import('../../apps/cms/src/payload.config')
  payloadConfig = module.payloadConfig
  collectionSlugs = payloadConfig.collections?.map(
    (collection) => collection.slug,
  )
})

describe('cms payload config', () => {
  it('registers first-phase collections and globals', () => {
    expect(collectionSlugs).toEqual(
      expect.arrayContaining([
        'users',
        'media',
        'articles',
        'categories',
        'tags',
        'authors',
        'topics',
        'placements',
      ]),
    )
    expect(payloadConfig.globals?.map((global) => global.slug)).toContain(
      'siteSettings',
    )
  })

  it('models the article editorial workflow states', () => {
    const articles = payloadConfig.collections?.find(
      (collection) => collection.slug === 'articles',
    )
    const status = articles?.fields.find(
      (field) => 'name' in field && field.name === 'status',
    )

    expect(status).toMatchObject({
      type: 'select',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Review', value: 'review' },
        { label: 'Published', value: 'published' },
      ],
    })
  })

  it('declares required CMS environment keys', () => {
    expect(requiredCmsEnvKeys).toEqual([
      'DATABASE_URL',
      'PAYLOAD_SECRET',
      'SITE_URL',
      'CMS_URL',
      'PREVIEW_SECRET',
      'REVALIDATION_SECRET',
      'OSS_REGION',
      'OSS_BUCKET',
      'OSS_ACCESS_KEY_ID',
      'OSS_ACCESS_KEY_SECRET',
    ])
  })

  it('fails clearly when a required CMS environment variable is missing', () => {
    expect(() => getRequiredCmsEnvValue('DATABASE_URL', {})).toThrow(
      'Missing required CMS environment variable: DATABASE_URL',
    )
  })

  it('does not force localhost as the Payload server URL in development', () => {
    expect(
      getCmsServerURL({
        CMS_URL: 'http://localhost:3102',
        NODE_ENV: 'development',
      }),
    ).toBeUndefined()
    expect(
      getCmsServerURL({
        CMS_URL: 'http://192.168.102.75:3102',
        NODE_ENV: 'development',
      }),
    ).toBe('http://192.168.102.75:3102')
  })

  it('keeps explicit origins required for production', () => {
    expect(
      getCmsAllowedOrigins({
        NODE_ENV: 'development',
      }),
    ).toBe('*')
    expect(
      getCmsConfiguredOrigins({
        CMS_URL: 'https://cms.example.com',
        SITE_URL: 'https://example.com',
      }),
    ).toEqual(['https://example.com', 'https://cms.example.com'])
    expect(() =>
      getCmsServerURL({
        NODE_ENV: 'production',
      }),
    ).toThrow('Missing required CMS environment variable: CMS_URL')
  })
})
