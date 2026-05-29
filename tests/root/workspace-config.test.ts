import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

const root = process.cwd()

describe('workspace bootstrap', () => {
  it('declares pnpm and turbo at the repo root', () => {
    const packageJsonPath = resolve(root, 'package.json')
    expect(existsSync(packageJsonPath)).toBe(true)

    const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf8'))

    expect(packageJson.packageManager).toBe('pnpm@10.8.1')
    expect(packageJson.scripts.dev).toBe('turbo run dev')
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

  it('documents the two-service Payload architecture in the README', () => {
    const readmePath = resolve(root, 'README.md')
    expect(existsSync(readmePath)).toBe(true)

    const readme = readFileSync(readmePath, 'utf8')

    expect(readme).toContain('apps/site')
    expect(readme).toContain('apps/cms')
    expect(readme).toContain('Payload')
    expect(readme).not.toContain('apps/api')
    expect(readme).not.toContain('NestJS')
  })

  it('documents site and cms as the only first-phase apps in AGENTS.md', () => {
    const agentsPath = resolve(root, 'AGENTS.md')
    expect(existsSync(agentsPath)).toBe(true)

    const agents = readFileSync(agentsPath, 'utf8')

    expect(agents).toContain('site + cms')
    expect(agents).toContain('Payload')
    expect(agents).not.toContain('site + cms + api')
    expect(agents).not.toContain('NestJS')
  })

  it('does not keep the removed NestJS API app in the workspace', () => {
    expect(existsSync(resolve(root, 'apps/api'))).toBe(false)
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
})
