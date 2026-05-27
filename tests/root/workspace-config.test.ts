import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

import {
  formatAddressSummary,
  parseDevServerLine,
} from '../../scripts/dev-launcher.js'

const root = process.cwd()

describe('workspace bootstrap', () => {
  it('declares pnpm and turbo at the repo root', () => {
    const packageJsonPath = resolve(root, 'package.json')
    expect(existsSync(packageJsonPath)).toBe(true)

    const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf8'))

    expect(packageJson.packageManager).toBe('pnpm@10.8.1')
    expect(packageJson.scripts.dev).toBe('node scripts/dev-launcher.js')
    expect(packageJson.scripts.build).toBe('turbo run build')
  })

  it('declares app and package workspaces', () => {
    const workspaceYamlPath = resolve(root, 'pnpm-workspace.yaml')
    expect(existsSync(workspaceYamlPath)).toBe(true)

    const workspaceYaml = readFileSync(workspaceYamlPath, 'utf8')

    expect(workspaceYaml).toContain('apps/*')
    expect(workspaceYaml).toContain('packages/*')
    expect(workspaceYaml).toContain('packages/*/*')
  })

  it('documents the three applications in the README', () => {
    const readmePath = resolve(root, 'README.md')
    expect(existsSync(readmePath)).toBe(true)

    const readme = readFileSync(readmePath, 'utf8')

    expect(readme).toContain('apps/site')
    expect(readme).toContain('apps/cms')
    expect(readme).toContain('apps/api')
  })

  it('avoids deprecated baseUrl in TypeScript configs', () => {
    for (const filePath of [
      'tsconfig.base.json',
      'apps/site/tsconfig.json',
      'apps/cms/tsconfig.json',
    ]) {
      const file = readFileSync(resolve(root, filePath), 'utf8')

      expect(file).not.toContain('"baseUrl"')
    }
  })

  it('uses a non-tsx-watch API dev entrypoint', () => {
    const apiPackageJsonPath = resolve(root, 'apps/api/package.json')
    const apiPackageJson = JSON.parse(readFileSync(apiPackageJsonPath, 'utf8'))

    expect(apiPackageJson.scripts.dev).toBe('pnpm build && PORT=3101 node dist/main.js')
  })

  it('uses non-overlapping dev ports for the web apps', () => {
    const sitePackageJson = JSON.parse(
      readFileSync(resolve(root, 'apps/site/package.json'), 'utf8'),
    )
    const cmsPackageJson = JSON.parse(
      readFileSync(resolve(root, 'apps/cms/package.json'), 'utf8'),
    )

    expect(sitePackageJson.scripts.dev).toBe('next dev')
    expect(cmsPackageJson.scripts.dev).toBe('next dev --port 3102')
  })

  it('parses local addresses from turbo dev output', () => {
    expect(
      parseDevServerLine(
        '@gaoge-news/site:dev:    - Local:        http://localhost:3001',
      ),
    ).toEqual({
      app: 'site',
      url: 'http://localhost:3001',
    })

    expect(
      parseDevServerLine('[gaoge-news] api local: http://localhost:3101'),
    ).toEqual({
      app: 'api',
      url: 'http://localhost:3101',
    })
  })

  it('formats a stable root-level address summary', () => {
    expect(
      formatAddressSummary({
        api: 'http://localhost:3101',
        cms: 'http://localhost:3102',
        site: 'http://localhost:3001',
      }),
    ).toBe(
      'Reader site: http://localhost:3001 | API: http://localhost:3101 | CMS: http://localhost:3102',
    )
  })
})
