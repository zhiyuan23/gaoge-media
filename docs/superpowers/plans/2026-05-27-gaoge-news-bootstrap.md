# Gaoge News Monorepo Bootstrap Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first working version of the `gaoge-news` monorepo with `apps/site`, `apps/cms`, `apps/api`, shared packages, base UI primitives, and verification commands.

**Architecture:** Start with a clean `pnpm + turbo` workspace. Keep the first iteration narrow: a reader-facing Next.js site, an editor-facing Next.js CMS shell, a NestJS API with health and article endpoints, and three shared packages (`shared`, `sdk`, `ui`) that prove cross-app contracts. Do not build real CMS workflows yet; only create a production-grade bootstrap that can compile, test, and evolve safely.

**Tech Stack:** `pnpm`, `turbo`, `TypeScript`, `Next.js`, `React`, `NestJS`, `Tailwind CSS v4`, `zod`, `Vitest`, `Testing Library`, `Supertest`

---

## Scope and Assumptions

- This plan covers bootstrap only, not the full media platform.
- The repository root is `/Users/snow/Documents/Gaoge/gaoge-news`.
- Package scope uses `@gaoge-news/*`.
- The first iteration uses a single API process and two Next.js apps.
- The first iteration seeds `packages/ui` with shadcn-compatible source components and a `components.json` home for later expansion.

## Planned File Structure

### Root workspace

- Create: `.gitignore`
- Create: `package.json`
- Create: `pnpm-workspace.yaml`
- Create: `turbo.json`
- Create: `tsconfig.base.json`
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `eslint.config.mjs`
- Create: `prettier.config.mjs`
- Create: `README.md`
- Create: `.github/workflows/ci.yml`
- Create: `tests/root/workspace-config.test.ts`

### Shared packages

- Create: `packages/shared/content/package.json`
- Create: `packages/shared/content/tsconfig.json`
- Create: `packages/shared/content/src/article.ts`
- Create: `packages/shared/content/src/index.ts`
- Create: `packages/sdk/content-client/package.json`
- Create: `packages/sdk/content-client/tsconfig.json`
- Create: `packages/sdk/content-client/src/index.ts`
- Create: `packages/sdk/content-client/src/types.ts`
- Create: `tests/packages/content-contracts.test.ts`

### UI package

- Create: `packages/ui/package.json`
- Create: `packages/ui/tsconfig.json`
- Create: `packages/ui/components.json`
- Create: `packages/ui/src/lib/cn.ts`
- Create: `packages/ui/src/components/button.tsx`
- Create: `packages/ui/src/components/card.tsx`
- Create: `packages/ui/src/styles/tokens.css`
- Create: `tests/packages/ui-primitives.test.tsx`

### API

- Create: `apps/api/package.json`
- Create: `apps/api/tsconfig.json`
- Create: `apps/api/tsconfig.build.json`
- Create: `apps/api/src/main.ts`
- Create: `apps/api/src/app.module.ts`
- Create: `apps/api/src/modules/health/health.controller.ts`
- Create: `apps/api/src/modules/health/health.module.ts`
- Create: `apps/api/src/modules/article/article.controller.ts`
- Create: `apps/api/src/modules/article/article.module.ts`
- Create: `apps/api/test/app.e2e-spec.ts`

### Site

- Create: `apps/site/package.json`
- Create: `apps/site/tsconfig.json`
- Create: `apps/site/next-env.d.ts`
- Create: `apps/site/next.config.ts`
- Create: `apps/site/postcss.config.mjs`
- Create: `apps/site/src/app/globals.css`
- Create: `apps/site/src/app/layout.tsx`
- Create: `apps/site/src/app/page.tsx`
- Create: `apps/site/src/features/home/home-page.tsx`
- Create: `apps/site/src/features/home/home-page.test.tsx`

### CMS

- Create: `apps/cms/package.json`
- Create: `apps/cms/tsconfig.json`
- Create: `apps/cms/next-env.d.ts`
- Create: `apps/cms/next.config.ts`
- Create: `apps/cms/postcss.config.mjs`
- Create: `apps/cms/src/app/globals.css`
- Create: `apps/cms/src/app/layout.tsx`
- Create: `apps/cms/src/app/page.tsx`
- Create: `apps/cms/src/features/dashboard/dashboard-page.tsx`
- Create: `apps/cms/src/features/dashboard/dashboard-page.test.tsx`

## Task 1: Initialize the Root Workspace

**Files:**
- Create: `.gitignore`
- Create: `package.json`
- Create: `pnpm-workspace.yaml`
- Create: `turbo.json`
- Create: `tsconfig.base.json`
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `eslint.config.mjs`
- Create: `prettier.config.mjs`
- Create: `tests/root/workspace-config.test.ts`

- [ ] **Step 1: Write the failing root workspace smoke test**

```ts
// tests/root/workspace-config.test.ts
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
})
```

- [ ] **Step 2: Run the root smoke test and verify it fails**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm exec vitest run tests/root/workspace-config.test.ts
```

Expected: FAIL because `package.json` and `pnpm-workspace.yaml` do not exist yet.

- [ ] **Step 3: Write the root workspace manifests**

```json
// package.json
{
  "name": "gaoge-news",
  "private": true,
  "type": "module",
  "packageManager": "pnpm@10.8.1",
  "engines": {
    "node": ">=22"
  },
  "scripts": {
    "dev": "turbo run dev --parallel",
    "build": "turbo run build",
    "test": "vitest run",
    "lint": "eslint . && prettier --check .",
    "lint:fix": "eslint . --fix && prettier --write .",
    "typecheck": "turbo run typecheck",
    "clean": "turbo run clean && rm -rf .turbo"
  },
  "devDependencies": {
    "@eslint/js": "^9.25.1",
    "@types/node": "^22.15.29",
    "eslint": "^9.25.1",
    "eslint-config-prettier": "^10.1.8",
    "eslint-plugin-import": "^2.32.0",
    "eslint-plugin-simple-import-sort": "^12.1.1",
    "globals": "^16.0.0",
    "prettier": "^3.5.3",
    "prettier-plugin-tailwindcss": "^0.6.11",
    "turbo": "^2.5.3",
    "typescript": "^5.9.3",
    "typescript-eslint": "^8.32.0",
    "vitest": "^3.1.4"
  }
}
```

```yaml
// pnpm-workspace.yaml
packages:
  - apps/*
  - packages/*
  - packages/*/*
```

```json
// turbo.json
{
  "tasks": {
    "dev": {
      "cache": false,
      "persistent": true
    },
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "dist/**"]
    },
    "typecheck": {
      "dependsOn": ["^typecheck"],
      "outputs": []
    },
    "test": {
      "dependsOn": ["^test"],
      "outputs": []
    },
    "clean": {
      "cache": false
    }
  }
}
```

```json
// tsconfig.base.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "baseUrl": "."
  }
}
```

```js
// prettier.config.mjs
export default {
  semi: false,
  singleQuote: true,
  trailingComma: 'all',
  plugins: ['prettier-plugin-tailwindcss'],
}
```

```js
// eslint.config.mjs
import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import importPlugin from 'eslint-plugin-import'
import simpleImportSort from 'eslint-plugin-simple-import-sort'

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx,js,mjs}'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    plugins: {
      import: importPlugin,
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      'import/first': 'error',
    },
  },
)
```

```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx', 'apps/**/*.test.ts', 'apps/**/*.test.tsx'],
    environmentMatchGlobs: [['**/*.test.tsx', 'jsdom']],
    setupFiles: ['./vitest.setup.ts'],
  },
})
```

```ts
// vitest.setup.ts
import '@testing-library/jest-dom/vitest'
```

```gitignore
// .gitignore
node_modules
.pnpm-store
.turbo
.next
dist
coverage
.env
.env.*
!.env.example
```

- [ ] **Step 4: Install the root toolchain**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm install
```

Expected: `pnpm-lock.yaml` is created and install exits with code `0`.

- [ ] **Step 5: Re-run the root smoke test and verify it passes**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm test -- --run tests/root/workspace-config.test.ts
```

Expected: PASS with `2 passed`.

- [ ] **Step 6: Initialize git and commit the root workspace**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
git init
git add .
git commit -m "chore: initialize gaoge-news workspace"
```

Expected: first commit contains only root workspace files and the smoke test.

## Task 2: Add Shared Content Contracts and the API Client Package

**Files:**
- Create: `packages/shared/content/package.json`
- Create: `packages/shared/content/tsconfig.json`
- Create: `packages/shared/content/src/article.ts`
- Create: `packages/shared/content/src/index.ts`
- Create: `packages/sdk/content-client/package.json`
- Create: `packages/sdk/content-client/tsconfig.json`
- Create: `packages/sdk/content-client/src/index.ts`
- Create: `packages/sdk/content-client/src/types.ts`
- Test: `tests/packages/content-contracts.test.ts`

- [ ] **Step 1: Write the failing shared-contract test**

```ts
// tests/packages/content-contracts.test.ts
import { describe, expect, it } from 'vitest'

import { articleSummarySchema } from '@gaoge-news/shared-content'
import { buildArticleListUrl } from '@gaoge-news/sdk-content-client'

describe('content contracts', () => {
  it('parses a valid article summary', () => {
    const parsed = articleSummarySchema.parse({
      id: 'article-1',
      title: '在场首篇稿件',
      slug: 'first-story',
      status: 'published',
      excerpt: '稿件摘要',
      publishedAt: '2026-05-27T09:00:00.000Z',
      author: {
        id: 'author-1',
        name: '编辑部',
      },
    })

    expect(parsed.slug).toBe('first-story')
  })

  it('builds the article list URL with pagination params', () => {
    expect(
      buildArticleListUrl({
        baseUrl: 'http://localhost:3001',
        page: 2,
        pageSize: 12,
      }),
    ).toBe('http://localhost:3001/api/articles?page=2&pageSize=12')
  })
})
```

- [ ] **Step 2: Run the contracts test and verify it fails**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm test -- --run tests/packages/content-contracts.test.ts
```

Expected: FAIL with module resolution errors because the shared packages do not exist yet.

- [ ] **Step 3: Create the shared content package**

```json
// packages/shared/content/package.json
{
  "name": "@gaoge-news/shared-content",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "scripts": {
    "typecheck": "tsc -p tsconfig.json --noEmit"
  },
  "dependencies": {
    "zod": "^3.24.4"
  }
}
```

```json
// packages/shared/content/tsconfig.json
{
  "extends": "../../../tsconfig.base.json",
  "compilerOptions": {
    "composite": true
  },
  "include": ["src/**/*.ts"]
}
```

```ts
// packages/shared/content/src/article.ts
import { z } from 'zod'

export const articleAuthorSchema = z.object({
  id: z.string(),
  name: z.string(),
})

export const articleSummarySchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  status: z.enum(['draft', 'published']),
  excerpt: z.string(),
  publishedAt: z.string().datetime(),
  author: articleAuthorSchema,
})

export type ArticleSummary = z.infer<typeof articleSummarySchema>
```

```ts
// packages/shared/content/src/index.ts
export * from './article'
```

- [ ] **Step 4: Create the content client package**

```json
// packages/sdk/content-client/package.json
{
  "name": "@gaoge-news/sdk-content-client",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "scripts": {
    "typecheck": "tsc -p tsconfig.json --noEmit"
  },
  "dependencies": {
    "@gaoge-news/shared-content": "workspace:*"
  }
}
```

```json
// packages/sdk/content-client/tsconfig.json
{
  "extends": "../../../tsconfig.base.json",
  "compilerOptions": {
    "composite": true
  },
  "include": ["src/**/*.ts"]
}
```

```ts
// packages/sdk/content-client/src/types.ts
export type BuildArticleListUrlInput = {
  baseUrl: string
  page: number
  pageSize: number
}
```

```ts
// packages/sdk/content-client/src/index.ts
import type { BuildArticleListUrlInput } from './types'

export const buildArticleListUrl = ({
  baseUrl,
  page,
  pageSize,
}: BuildArticleListUrlInput) =>
  `${baseUrl}/api/articles?page=${page}&pageSize=${pageSize}`
```

- [ ] **Step 5: Re-run the contracts test and verify it passes**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm install
pnpm test -- --run tests/packages/content-contracts.test.ts
```

Expected: PASS with `2 passed`.

- [ ] **Step 6: Commit the shared contracts layer**

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
git add packages tests pnpm-lock.yaml
git commit -m "feat: add shared content contracts and sdk bootstrap"
```

## Task 3: Seed the Shared UI Package

**Files:**
- Create: `packages/ui/package.json`
- Create: `packages/ui/tsconfig.json`
- Create: `packages/ui/components.json`
- Create: `packages/ui/src/lib/cn.ts`
- Create: `packages/ui/src/components/button.tsx`
- Create: `packages/ui/src/components/card.tsx`
- Create: `packages/ui/src/styles/tokens.css`
- Test: `tests/packages/ui-primitives.test.tsx`

- [ ] **Step 1: Write the failing UI primitive test**

```tsx
// tests/packages/ui-primitives.test.tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Button, Card, CardContent, CardHeader, CardTitle } from '@gaoge-news/ui'

describe('ui package', () => {
  it('renders button and card primitives', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>在场编辑台</CardTitle>
        </CardHeader>
        <CardContent>
          <Button>发布稿件</Button>
        </CardContent>
      </Card>,
    )

    expect(screen.getByText('在场编辑台')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '发布稿件' })).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run the UI primitive test and verify it fails**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm test -- --run tests/packages/ui-primitives.test.tsx
```

Expected: FAIL because the package and exports do not exist yet.

- [ ] **Step 3: Create the UI package with shadcn-compatible base files**

```json
// packages/ui/package.json
{
  "name": "@gaoge-news/ui",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "scripts": {
    "typecheck": "tsc -p tsconfig.json --noEmit"
  },
  "dependencies": {
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "react": "^19.1.0",
    "tailwind-merge": "^3.3.0"
  }
}
```

```json
// packages/ui/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "jsx": "react-jsx",
    "composite": true
  },
  "include": ["src/**/*.ts", "src/**/*.tsx"]
}
```

```json
// packages/ui/components.json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/styles/tokens.css",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}
```

```ts
// packages/ui/src/lib/cn.ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
```

```tsx
// packages/ui/src/components/button.tsx
import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes } from 'react'

import { cn } from '../lib/cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-black text-white hover:bg-black/85',
        secondary: 'bg-zinc-100 text-zinc-950 hover:bg-zinc-200',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
)

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>

export const Button = ({ className, variant, ...props }: ButtonProps) => (
  <button className={cn(buttonVariants({ variant }), className)} {...props} />
)
```

```tsx
// packages/ui/src/components/card.tsx
import type { HTMLAttributes } from 'react'

import { cn } from '../lib/cn'

export const Card = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('rounded-[24px] border border-zinc-200 bg-white shadow-sm', className)} {...props} />
)

export const CardHeader = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('flex flex-col gap-2 p-6', className)} {...props} />
)

export const CardTitle = ({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={cn('text-lg font-semibold tracking-tight', className)} {...props} />
)

export const CardContent = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('p-6 pt-0', className)} {...props} />
)
```

```css
// packages/ui/src/styles/tokens.css
:root {
  --background: #f6f3ee;
  --foreground: #111111;
  --card: #ffffff;
  --muted: #71717a;
  --border: #e4e4e7;
}
```

```ts
// packages/ui/src/index.ts
export * from './components/button'
export * from './components/card'
export * from './lib/cn'
```

- [ ] **Step 4: Add React test dependencies and run the UI test**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm add -D @testing-library/react @testing-library/jest-dom jsdom
pnpm test -- --run tests/packages/ui-primitives.test.tsx
```

Expected: PASS with `1 passed`.

- [ ] **Step 5: Commit the shared UI package**

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
git add packages tests package.json pnpm-lock.yaml
git commit -m "feat: seed shared ui primitives"
```

## Task 4: Bootstrap the NestJS API

**Files:**
- Create: `apps/api/package.json`
- Create: `apps/api/tsconfig.json`
- Create: `apps/api/tsconfig.build.json`
- Create: `apps/api/src/main.ts`
- Create: `apps/api/src/app.module.ts`
- Create: `apps/api/src/modules/health/health.controller.ts`
- Create: `apps/api/src/modules/health/health.module.ts`
- Create: `apps/api/src/modules/article/article.controller.ts`
- Create: `apps/api/src/modules/article/article.module.ts`
- Test: `apps/api/test/app.e2e-spec.ts`

- [ ] **Step 1: Write the failing API e2e test**

```ts
// apps/api/test/app.e2e-spec.ts
import { INestApplication } from '@nestjs/common'
import { Test } from '@nestjs/testing'
import request from 'supertest'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { AppModule } from '../src/app.module'

describe('api bootstrap', () => {
  let app: INestApplication

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile()

    app = moduleRef.createNestApplication()
    await app.init()
  })

  afterAll(async () => {
    await app.close()
  })

  it('returns health status', async () => {
    const response = await request(app.getHttpServer()).get('/health')

    expect(response.status).toBe(200)
    expect(response.body).toEqual({ status: 'ok' })
  })

  it('returns article summaries', async () => {
    const response = await request(app.getHttpServer()).get('/api/articles')

    expect(response.status).toBe(200)
    expect(response.body.items).toHaveLength(2)
    expect(response.body.items[0].slug).toBe('opening-note')
  })
})
```

- [ ] **Step 2: Run the API e2e test and verify it fails**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm test -- --run apps/api/test/app.e2e-spec.ts
```

Expected: FAIL because the NestJS app does not exist yet.

- [ ] **Step 3: Create the API app files**

```json
// apps/api/package.json
{
  "name": "@gaoge-news/api",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/main.ts",
    "build": "tsc -p tsconfig.build.json",
    "typecheck": "tsc -p tsconfig.json --noEmit",
    "test": "vitest run"
  },
  "dependencies": {
    "@gaoge-news/shared-content": "workspace:*",
    "@nestjs/common": "^11.0.0",
    "@nestjs/core": "^11.0.0",
    "@nestjs/platform-express": "^11.0.0",
    "reflect-metadata": "^0.2.2",
    "rxjs": "^7.8.2"
  },
  "devDependencies": {
    "@nestjs/testing": "^11.0.0",
    "supertest": "^7.1.1",
    "tsx": "^4.19.4"
  }
}
```

```json
// apps/api/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": ["node"]
  },
  "include": ["src/**/*.ts", "test/**/*.ts"]
}
```

```json
// apps/api/tsconfig.build.json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "noEmit": false,
    "outDir": "dist",
    "module": "NodeNext",
    "moduleResolution": "NodeNext"
  },
  "exclude": ["test/**/*.ts"]
}
```

```ts
// apps/api/src/main.ts
import 'reflect-metadata'

import { NestFactory } from '@nestjs/core'

import { AppModule } from './app.module'

const bootstrap = async () => {
  const app = await NestFactory.create(AppModule)
  await app.listen(3001)
}

void bootstrap()
```

```ts
// apps/api/src/app.module.ts
import { Module } from '@nestjs/common'

import { ArticleModule } from './modules/article/article.module'
import { HealthModule } from './modules/health/health.module'

@Module({
  imports: [HealthModule, ArticleModule],
})
export class AppModule {}
```

```ts
// apps/api/src/modules/health/health.controller.ts
import { Controller, Get } from '@nestjs/common'

@Controller('health')
export class HealthController {
  @Get()
  getHealth() {
    return { status: 'ok' }
  }
}
```

```ts
// apps/api/src/modules/health/health.module.ts
import { Module } from '@nestjs/common'

import { HealthController } from './health.controller'

@Module({
  controllers: [HealthController],
})
export class HealthModule {}
```

```ts
// apps/api/src/modules/article/article.controller.ts
import { Controller, Get } from '@nestjs/common'

import type { ArticleSummary } from '@gaoge-news/shared-content'

const items: ArticleSummary[] = [
  {
    id: 'article-1',
    title: '在场开篇',
    slug: 'opening-note',
    status: 'published',
    excerpt: '平台启动说明',
    publishedAt: '2026-05-27T09:00:00.000Z',
    author: {
      id: 'author-1',
      name: '编辑部',
    },
  },
  {
    id: 'article-2',
    title: '第一期人物稿',
    slug: 'first-profile',
    status: 'published',
    excerpt: '第一期人物预告',
    publishedAt: '2026-05-27T10:00:00.000Z',
    author: {
      id: 'author-2',
      name: '场记',
    },
  },
]

@Controller('api/articles')
export class ArticleController {
  @Get()
  listArticles() {
    return { items, total: items.length }
  }
}
```

```ts
// apps/api/src/modules/article/article.module.ts
import { Module } from '@nestjs/common'

import { ArticleController } from './article.controller'

@Module({
  controllers: [ArticleController],
})
export class ArticleModule {}
```

- [ ] **Step 4: Install dependencies and run the API test**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm install
pnpm --filter @gaoge-news/api test -- --run apps/api/test/app.e2e-spec.ts
```

Expected: PASS with `2 passed`.

- [ ] **Step 5: Commit the API bootstrap**

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
git add apps/api packages/shared package.json pnpm-lock.yaml
git commit -m "feat: bootstrap content api"
```

## Task 5: Bootstrap the Reader Site

**Files:**
- Create: `apps/site/package.json`
- Create: `apps/site/tsconfig.json`
- Create: `apps/site/next-env.d.ts`
- Create: `apps/site/next.config.ts`
- Create: `apps/site/postcss.config.mjs`
- Create: `apps/site/src/app/globals.css`
- Create: `apps/site/src/app/layout.tsx`
- Create: `apps/site/src/app/page.tsx`
- Create: `apps/site/src/features/home/home-page.tsx`
- Test: `apps/site/src/features/home/home-page.test.tsx`

- [ ] **Step 1: Write the failing site feature test**

```tsx
// apps/site/src/features/home/home-page.test.tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { HomePage } from './home-page'

describe('HomePage', () => {
  it('renders the brand, hero copy, and article list', () => {
    render(<HomePage />)

    expect(screen.getByText('在场 | SCENE')).toBeInTheDocument()
    expect(screen.getByText('独立媒体品牌，面向新闻、专题与人物写作')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '进入文章' })).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run the site feature test and verify it fails**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm test -- --run apps/site/src/features/home/home-page.test.tsx
```

Expected: FAIL because the Next app and feature files do not exist yet.

- [ ] **Step 3: Create the site app files**

```json
// apps/site/package.json
{
  "name": "@gaoge-news/site",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "test": "vitest run",
    "typecheck": "tsc -p tsconfig.json --noEmit"
  },
  "dependencies": {
    "@gaoge-news/shared-content": "workspace:*",
    "@gaoge-news/ui": "workspace:*",
    "next": "^15.3.2",
    "react": "^19.1.0",
    "react-dom": "^19.1.0"
  },
  "devDependencies": {
    "@types/react": "^19.1.6",
    "@types/react-dom": "^19.1.5"
  }
}
```

```json
// apps/site/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "jsx": "preserve",
    "paths": {
      "@/*": ["./src/*"]
    },
    "plugins": [
      {
        "name": "next"
      }
    ]
  },
  "include": ["next-env.d.ts", "src/**/*.ts", "src/**/*.tsx"],
  "exclude": ["node_modules"]
}
```

```ts
// apps/site/next-env.d.ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />

// This file should stay auto-managed by Next.js.
```

```ts
// apps/site/next.config.ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {}

export default nextConfig
```

```js
// apps/site/postcss.config.mjs
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

```css
// apps/site/src/app/globals.css
@import 'tailwindcss';

@import '@gaoge-news/ui/src/styles/tokens.css';

body {
  min-height: 100vh;
  background: var(--background);
  color: var(--foreground);
}
```

```tsx
// apps/site/src/app/layout.tsx
import type { ReactNode } from 'react'

import './globals.css'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
```

```tsx
// apps/site/src/features/home/home-page.tsx
import { Button, Card, CardContent, CardHeader, CardTitle } from '@gaoge-news/ui'

export const HomePage = () => (
  <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-12">
    <section className="flex flex-col gap-4">
      <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">在场 | SCENE</p>
      <h1 className="max-w-3xl text-5xl font-semibold tracking-tight">独立媒体品牌，面向新闻、专题与人物写作</h1>
      <p className="max-w-2xl text-lg text-zinc-600">先完成可运行的内容站骨架，再逐步接入真实栏目、文章和 SEO 策略。</p>
      <div>
        <Button>进入文章</Button>
      </div>
    </section>

    <section className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>最新稿件</CardTitle>
        </CardHeader>
        <CardContent>这里将在下一阶段接入真实文章列表。</CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>专题能力</CardTitle>
        </CardHeader>
        <CardContent>这里将在下一阶段接入专题页和作者页。</CardContent>
      </Card>
    </section>
  </main>
)
```

```tsx
// apps/site/src/app/page.tsx
import { HomePage } from '@/features/home/home-page'

export default function Page() {
  return <HomePage />
}
```

- [ ] **Step 4: Install Next.js style dependencies and run the site test**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm add -D @tailwindcss/postcss tailwindcss
pnpm --filter @gaoge-news/site exec vitest run src/features/home/home-page.test.tsx
```

Expected: PASS with `1 passed`.

- [ ] **Step 5: Commit the reader site bootstrap**

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
git add apps/site packages/ui package.json pnpm-lock.yaml
git commit -m "feat: bootstrap reader site"
```

## Task 6: Bootstrap the CMS App

**Files:**
- Create: `apps/cms/package.json`
- Create: `apps/cms/tsconfig.json`
- Create: `apps/cms/next-env.d.ts`
- Create: `apps/cms/next.config.ts`
- Create: `apps/cms/postcss.config.mjs`
- Create: `apps/cms/src/app/globals.css`
- Create: `apps/cms/src/app/layout.tsx`
- Create: `apps/cms/src/app/page.tsx`
- Create: `apps/cms/src/features/dashboard/dashboard-page.tsx`
- Test: `apps/cms/src/features/dashboard/dashboard-page.test.tsx`

- [ ] **Step 1: Write the failing CMS feature test**

```tsx
// apps/cms/src/features/dashboard/dashboard-page.test.tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { DashboardPage } from './dashboard-page'

describe('DashboardPage', () => {
  it('renders the CMS overview cards', () => {
    render(<DashboardPage />)

    expect(screen.getByText('内容后台')).toBeInTheDocument()
    expect(screen.getByText('稿件')).toBeInTheDocument()
    expect(screen.getByText('专题')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '新建稿件' })).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run the CMS feature test and verify it fails**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm test -- --run apps/cms/src/features/dashboard/dashboard-page.test.tsx
```

Expected: FAIL because the CMS app files do not exist yet.

- [ ] **Step 3: Create the CMS app files**

```json
// apps/cms/package.json
{
  "name": "@gaoge-news/cms",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "next dev --port 3002",
    "build": "next build",
    "test": "vitest run",
    "typecheck": "tsc -p tsconfig.json --noEmit"
  },
  "dependencies": {
    "@gaoge-news/ui": "workspace:*",
    "next": "^15.3.2",
    "react": "^19.1.0",
    "react-dom": "^19.1.0"
  }
}
```

```json
// apps/cms/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "jsx": "preserve",
    "paths": {
      "@/*": ["./src/*"]
    },
    "plugins": [
      {
        "name": "next"
      }
    ]
  },
  "include": ["next-env.d.ts", "src/**/*.ts", "src/**/*.tsx"],
  "exclude": ["node_modules"]
}
```

```ts
// apps/cms/next-env.d.ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />

// This file should stay auto-managed by Next.js.
```

```ts
// apps/cms/next.config.ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {}

export default nextConfig
```

```js
// apps/cms/postcss.config.mjs
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

```css
// apps/cms/src/app/globals.css
@import 'tailwindcss';

@import '@gaoge-news/ui/src/styles/tokens.css';

body {
  min-height: 100vh;
  background: #f8f8f8;
  color: var(--foreground);
}
```

```tsx
// apps/cms/src/app/layout.tsx
import type { ReactNode } from 'react'

import './globals.css'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
```

```tsx
// apps/cms/src/features/dashboard/dashboard-page.tsx
import { Button, Card, CardContent, CardHeader, CardTitle } from '@gaoge-news/ui'

const stats = [
  { label: '稿件', value: '24' },
  { label: '专题', value: '4' },
  { label: '作者', value: '8' },
]

export const DashboardPage = () => (
  <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-12">
    <section className="flex items-center justify-between">
      <div className="flex flex-col gap-2">
        <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">内容后台</p>
        <h1 className="text-4xl font-semibold tracking-tight">在场 CMS 启动面板</h1>
      </div>
      <Button>新建稿件</Button>
    </section>

    <section className="grid gap-6 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardHeader>
            <CardTitle>{stat.label}</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-semibold">{stat.value}</CardContent>
        </Card>
      ))}
    </section>
  </main>
)
```

```tsx
// apps/cms/src/app/page.tsx
import { DashboardPage } from '@/features/dashboard/dashboard-page'

export default function Page() {
  return <DashboardPage />
}
```

- [ ] **Step 4: Run the CMS test and verify it passes**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm --filter @gaoge-news/cms exec vitest run src/features/dashboard/dashboard-page.test.tsx
```

Expected: PASS with `1 passed`.

- [ ] **Step 5: Commit the CMS bootstrap**

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
git add apps/cms packages/ui pnpm-lock.yaml
git commit -m "feat: bootstrap cms shell"
```

## Task 7: Add README and CI Verification

**Files:**
- Create: `README.md`
- Create: `.github/workflows/ci.yml`

- [ ] **Step 1: Write the failing CI assumptions test**

Append this case to `tests/root/workspace-config.test.ts`:

```ts
it('documents the three applications in the README', () => {
  const readmePath = resolve(root, 'README.md')
  expect(existsSync(readmePath)).toBe(true)

  const readme = readFileSync(readmePath, 'utf8')

  expect(readme).toContain('apps/site')
  expect(readme).toContain('apps/cms')
  expect(readme).toContain('apps/api')
})
```

- [ ] **Step 2: Run the root smoke test and verify it fails**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm test -- --run tests/root/workspace-config.test.ts
```

Expected: FAIL because `README.md` does not exist yet.

- [ ] **Step 3: Add the project README and GitHub Actions workflow**

````md
// README.md
# gaoge-news

Independent media platform monorepo for the `在场 | SCENE` reader site, CMS, and content API.

## Applications

- `apps/site`: reader-facing Next.js site
- `apps/cms`: editor-facing Next.js CMS
- `apps/api`: NestJS content API

## Shared Packages

- `packages/shared/content`: shared content schemas and types
- `packages/sdk/content-client`: shared API client helpers
- `packages/ui`: shared React UI primitives

## Commands

```bash
pnpm install
pnpm dev
pnpm build
pnpm test
pnpm typecheck
```
````

```yaml
// .github/workflows/ci.yml
name: ci

on:
  push:
    branches: [main]
  pull_request:

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 10.8.1
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm test
      - run: pnpm typecheck
      - run: pnpm build
```

- [ ] **Step 4: Run the full verification set**

Run:

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
pnpm test
pnpm typecheck
pnpm build
```

Expected:

- `pnpm test` exits `0`
- `pnpm typecheck` exits `0`
- `pnpm build` produces `.next` for `site` and `cms`, and `dist` for `api`

- [ ] **Step 5: Commit the bootstrap documentation and CI**

```bash
cd /Users/snow/Documents/Gaoge/gaoge-news
git add README.md .github tests pnpm-lock.yaml
git commit -m "chore: add bootstrap docs and ci"
```

## Self-Review

### Spec coverage

- Independent monorepo boundary: covered by Task 1 bootstrap and Task 7 CI
- `apps/site`, `apps/cms`, `apps/api`: covered by Tasks 4, 5, and 6
- Shared packages: covered by Tasks 2 and 3
- React + Next.js + NestJS + shadcn-compatible UI: covered by Tasks 3, 4, 5, and 6

### Placeholder scan

- No `TBD`, `TODO`, or deferred “fill this later” placeholders are left inside the task steps
- Each code-writing step includes concrete file content
- Each verification step includes an exact command and expected result

### Type consistency

- Shared article contracts come from `@gaoge-news/shared-content`
- SDK utilities come from `@gaoge-news/sdk-content-client`
- Shared UI exports come from `@gaoge-news/ui`
- Reader site and CMS both consume the shared UI package
