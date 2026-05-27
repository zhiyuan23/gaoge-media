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
    expect(packageJson.scripts.dev).toBe('turbo run dev --parallel')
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
})
