import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

const root = process.cwd()

describe('deployment config', () => {
  it('declares required production environment keys', async () => {
    const { requiredDeploymentEnvKeys } = await import('../../deployment/env')

    expect(requiredDeploymentEnvKeys).toEqual([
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

  it('defines site, cms, and postgres compose services', () => {
    const composePath = resolve(root, 'deployment/docker-compose.yml')
    expect(existsSync(composePath)).toBe(true)

    const compose = readFileSync(composePath, 'utf8')

    expect(compose).toContain('site:')
    expect(compose).toContain('cms:')
    expect(compose).toContain('postgres:')
    expect(compose).not.toContain('api:')
  })

  it('includes nginx routing and postgres backup scripts', () => {
    const nginx = readFileSync(
      resolve(root, 'deployment/nginx/gaoge-news.conf'),
      'utf8',
    )
    const backup = readFileSync(
      resolve(root, 'deployment/postgres/backup.sh'),
      'utf8',
    )
    const restore = readFileSync(
      resolve(root, 'deployment/postgres/restore-check.sh'),
      'utf8',
    )

    expect(nginx).toContain('upstream gaoge_site')
    expect(nginx).toContain('upstream gaoge_cms')
    expect(backup).toContain('pg_dump')
    expect(restore).toContain('pg_restore')
  })
})
