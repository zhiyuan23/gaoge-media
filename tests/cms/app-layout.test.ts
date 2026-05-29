import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

const root = process.cwd()

describe('cms app layouts', () => {
  it('keeps Payload admin as a separate root layout', () => {
    expect(existsSync(resolve(root, 'apps/cms/src/app/layout.tsx'))).toBe(false)
    expect(
      existsSync(resolve(root, 'apps/cms/src/app/(shell)/layout.tsx')),
    ).toBe(true)
    expect(
      existsSync(resolve(root, 'apps/cms/src/app/(payload)/layout.tsx')),
    ).toBe(true)
  })

  it('uses the generated Payload import map for admin routes', () => {
    const layout = readFileSync(
      resolve(root, 'apps/cms/src/app/(payload)/layout.tsx'),
      'utf8',
    )
    const page = readFileSync(
      resolve(
        root,
        'apps/cms/src/app/(payload)/admin/[[...segments]]/page.tsx',
      ),
      'utf8',
    )

    expect(layout).toContain("from './admin/importMap.js'")
    expect(page).toContain("from '../importMap.js'")
  })
})
