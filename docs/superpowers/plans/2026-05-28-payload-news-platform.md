# Payload News Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the monorepo as a two-service Payload CMS and reader-site news platform.

**Architecture:** `apps/cms` embeds Payload Admin, Payload collections, public content endpoints, preview endpoints, and PostgreSQL/OSS-ready configuration. `apps/site` is an independent Next.js reader site that consumes CMS public APIs through `packages/sdk/content-client`; shared schemas live in `packages/shared/content`, and reusable Tailwind/Radix UI source primitives live in `packages/ui`.

**Tech Stack:** pnpm workspaces, Turbo, TypeScript, Vitest, Next.js App Router, Payload 3.85, PostgreSQL adapter, S3-compatible OSS storage, Tailwind CSS v4, Radix primitives, shadcn-style source-owned UI.

---

## File Structure

- Modify `AGENTS.md` to replace `site + cms + api / NestJS` rules with `site + cms / Payload` rules.
- Modify `README.md` to document the two-service runtime shape, commands, environment variables, and deployment helpers.
- Modify `package.json`, `turbo.json`, `pnpm-workspace.yaml`, `vitest.config.ts`, and `.github/workflows/ci.yml` to remove API assumptions and keep root checks.
- Delete `apps/api/**` because the NestJS service is explicitly out of scope.
- Modify `apps/cms/package.json`, `apps/cms/next.config.ts`, `apps/cms/tsconfig.json`, and `apps/cms/src/app/**` for Payload integration.
- Create `apps/cms/src/payload.config.ts`, `apps/cms/src/payload-types.ts`, `apps/cms/src/collections/**`, `apps/cms/src/globals/site-settings.ts`, `apps/cms/src/access/**`, `apps/cms/src/lib/**`, and Payload route handlers under `apps/cms/src/app/(payload)/**`.
- Create public CMS route handlers under `apps/cms/src/app/api/public/**`, `apps/cms/src/app/api/preview/**`, and `apps/cms/src/app/api/revalidate/**`.
- Modify `packages/shared/content/src/**` for runtime-agnostic content enums, DTOs, and zod schemas.
- Modify `packages/sdk/content-client/src/**` for URL construction, response validation, preview token support, and normalized errors.
- Modify `packages/ui/src/**` for Button, Badge, Card, Separator, Skeleton, Dialog, DropdownMenu, NavigationMenu, Popover, Tabs, Tooltip, Sheet, Pagination, and news cards.
- Modify `apps/site/src/app/**` and create `apps/site/src/features/**` for homepage, article, category, topic, author, preview failure, RSS, and sitemap routes.
- Create `deployment/docker-compose.yml`, `deployment/nginx/gaoge-news.conf`, `deployment/postgres/backup.sh`, `deployment/postgres/restore-check.sh`, and `deployment/env.ts`.
- Modify and add tests under `tests/root/**`, `tests/packages/**`, `tests/cms/**`, `tests/site/**`, `apps/site/src/**/*.test.tsx`, and `apps/cms/src/**/*.test.ts`.

## Task 1: Lock Workspace Shape and Documentation

**Files:**

- Modify: `tests/root/workspace-config.test.ts`
- Modify: `AGENTS.md`
- Modify: `README.md`
- Modify: `package.json`
- Delete: `apps/api/**`

- [ ] **Step 1: Write failing tests for the new workspace shape**

Replace `tests/root/workspace-config.test.ts` with tests that assert README and `AGENTS.md` document only `apps/site` and `apps/cms`, that `apps/api` is absent, and that root scripts remain present.

- [ ] **Step 2: Run the focused test and verify RED**

Run: `pnpm test tests/root/workspace-config.test.ts`
Expected: FAIL because README and `AGENTS.md` still mention `apps/api`.

- [ ] **Step 3: Update docs and remove API app**

Update `AGENTS.md` and `README.md` to describe `site + cms`, Payload Admin, Payload public APIs, and no NestJS first-phase service. Remove `apps/api`.

- [ ] **Step 4: Run the focused test and verify GREEN**

Run: `pnpm test tests/root/workspace-config.test.ts`
Expected: PASS.

## Task 2: Expand Shared Content Contracts

**Files:**

- Modify: `packages/shared/content/src/article.ts`
- Create: `packages/shared/content/src/author.ts`
- Create: `packages/shared/content/src/category.ts`
- Create: `packages/shared/content/src/common.ts`
- Create: `packages/shared/content/src/media.ts`
- Create: `packages/shared/content/src/topic.ts`
- Modify: `packages/shared/content/src/index.ts`
- Modify: `tests/packages/content-contracts.test.ts`

- [ ] **Step 1: Write failing schema tests**

Add tests for `ArticleStatus` values `draft`, `review`, and `published`; article detail DTOs; category, tag, topic, author, media DTOs; paginated response validation; and preview error validation.

- [ ] **Step 2: Run shared contract tests and verify RED**

Run: `pnpm test tests/packages/content-contracts.test.ts`
Expected: FAIL because the new schemas do not exist.

- [ ] **Step 3: Implement shared schemas**

Add zod schemas and exported TypeScript types with no React, Next.js, Payload, database, or Node request imports.

- [ ] **Step 4: Run shared contract tests and verify GREEN**

Run: `pnpm test tests/packages/content-contracts.test.ts`
Expected: PASS.

## Task 3: Build SDK Client Boundary

**Files:**

- Modify: `packages/sdk/content-client/src/types.ts`
- Modify: `packages/sdk/content-client/src/index.ts`
- Create: `packages/sdk/content-client/src/errors.ts`
- Create: `packages/sdk/content-client/src/request.ts`
- Create: `tests/packages/content-client.test.ts`

- [ ] **Step 1: Write failing SDK tests**

Test URL building for homepage, articles, article detail, category, topic, author, RSS, sitemap, and preview endpoints. Test response validation errors and CMS unavailable errors.

- [ ] **Step 2: Run SDK tests and verify RED**

Run: `pnpm test tests/packages/content-client.test.ts`
Expected: FAIL because the SDK client APIs do not exist.

- [ ] **Step 3: Implement SDK client**

Implement `createContentClient({ baseUrl, previewSecret, fetcher })`, normalized `ContentClientError`, URL helpers, and zod response parsing using `@gaoge-news/shared-content`.

- [ ] **Step 4: Run SDK tests and verify GREEN**

Run: `pnpm test tests/packages/content-client.test.ts`
Expected: PASS.

## Task 4: Integrate Payload CMS

**Files:**

- Modify: `apps/cms/package.json`
- Modify: `apps/cms/next.config.ts`
- Modify: `apps/cms/tsconfig.json`
- Create: `apps/cms/src/payload.config.ts`
- Create: `apps/cms/src/payload-types.ts`
- Create: `apps/cms/src/access/roles.ts`
- Create: `apps/cms/src/collections/users.ts`
- Create: `apps/cms/src/collections/media.ts`
- Create: `apps/cms/src/collections/articles.ts`
- Create: `apps/cms/src/collections/categories.ts`
- Create: `apps/cms/src/collections/tags.ts`
- Create: `apps/cms/src/collections/authors.ts`
- Create: `apps/cms/src/collections/topics.ts`
- Create: `apps/cms/src/collections/placements.ts`
- Create: `apps/cms/src/globals/site-settings.ts`
- Create: `apps/cms/src/lib/env.ts`
- Create: `tests/cms/payload-config.test.ts`

- [ ] **Step 1: Write failing Payload config tests**

Test that config exposes collections `users`, `media`, `articles`, `categories`, `tags`, `authors`, `topics`, and `placements`; that `articles.status` includes `draft`, `review`, and `published`; and that required env validation lists database, Payload, site, preview, and OSS variables.

- [ ] **Step 2: Run CMS config tests and verify RED**

Run: `pnpm test tests/cms/payload-config.test.ts`
Expected: FAIL because the Payload config and env modules do not exist.

- [ ] **Step 3: Install CMS dependencies**

Run: `pnpm add payload@^3.85.0 @payloadcms/next@^3.85.0 @payloadcms/db-postgres@^3.85.0 @payloadcms/richtext-lexical@^3.85.0 @payloadcms/storage-s3@^3.85.0 sharp graphql --filter @gaoge-news/cms`

- [ ] **Step 4: Implement Payload config and collections**

Use `buildConfig`, `postgresAdapter`, `lexicalEditor`, `s3Storage`, and Payload collection config files. OSS uses the S3-compatible adapter with env-driven endpoint, region, bucket, credentials, and optional public base URL.

- [ ] **Step 5: Run CMS config tests and verify GREEN**

Run: `pnpm test tests/cms/payload-config.test.ts`
Expected: PASS.

## Task 5: Add CMS Public, Preview, and Revalidation Routes

**Files:**

- Create: `apps/cms/src/app/api/public/home/route.ts`
- Create: `apps/cms/src/app/api/public/articles/route.ts`
- Create: `apps/cms/src/app/api/public/articles/[slug]/route.ts`
- Create: `apps/cms/src/app/api/public/categories/[slug]/route.ts`
- Create: `apps/cms/src/app/api/public/topics/[slug]/route.ts`
- Create: `apps/cms/src/app/api/public/authors/[slug]/route.ts`
- Create: `apps/cms/src/app/api/preview/articles/[slug]/route.ts`
- Create: `apps/cms/src/app/api/revalidate/route.ts`
- Create: `apps/cms/src/lib/public-content.ts`
- Create: `tests/cms/public-content.test.ts`

- [ ] **Step 1: Write failing route helper tests**

Test that public queries filter to published articles, preview checks `PREVIEW_SECRET`, and revalidation checks `REVALIDATION_SECRET`.

- [ ] **Step 2: Run CMS route helper tests and verify RED**

Run: `pnpm test tests/cms/public-content.test.ts`
Expected: FAIL because helpers do not exist.

- [ ] **Step 3: Implement route helpers and Next handlers**

Use Payload Local API only inside CMS route handlers. Return shared DTO shapes and safe error JSON.

- [ ] **Step 4: Run CMS route helper tests and verify GREEN**

Run: `pnpm test tests/cms/public-content.test.ts`
Expected: PASS.

## Task 6: Build UI Primitive Foundation

**Files:**

- Modify: `packages/ui/package.json`
- Modify: `packages/ui/src/index.ts`
- Modify: `packages/ui/src/components/button.tsx`
- Modify: `packages/ui/src/components/card.tsx`
- Create: `packages/ui/src/components/badge.tsx`
- Create: `packages/ui/src/components/separator.tsx`
- Create: `packages/ui/src/components/skeleton.tsx`
- Create: `packages/ui/src/components/dialog.tsx`
- Create: `packages/ui/src/components/dropdown-menu.tsx`
- Create: `packages/ui/src/components/navigation-menu.tsx`
- Create: `packages/ui/src/components/popover.tsx`
- Create: `packages/ui/src/components/tabs.tsx`
- Create: `packages/ui/src/components/tooltip.tsx`
- Create: `packages/ui/src/components/sheet.tsx`
- Create: `packages/ui/src/components/pagination.tsx`
- Create: `packages/ui/src/news/article-card.tsx`
- Create: `packages/ui/src/news/topic-card.tsx`
- Create: `packages/ui/src/news/author-card.tsx`
- Create: `packages/ui/src/news/placement-section.tsx`
- Modify: `tests/packages/ui-primitives.test.tsx`

- [ ] **Step 1: Write failing UI tests**

Test that exported primitives render accessible roles and that news cards render article, topic, and author DTOs.

- [ ] **Step 2: Run UI tests and verify RED**

Run: `pnpm test tests/packages/ui-primitives.test.tsx`
Expected: FAIL because new components are not exported.

- [ ] **Step 3: Install Radix dependencies**

Run: `pnpm add @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-navigation-menu @radix-ui/react-popover @radix-ui/react-tabs @radix-ui/react-tooltip @radix-ui/react-separator class-variance-authority clsx tailwind-merge --filter @gaoge-news/ui`

- [ ] **Step 4: Implement shadcn-style primitives**

Use source-owned components, semantic CSS variables, `cn()`, Radix wrappers for interactive primitives, and no feature-page direct Radix imports.

- [ ] **Step 5: Run UI tests and verify GREEN**

Run: `pnpm test tests/packages/ui-primitives.test.tsx`
Expected: PASS.

## Task 7: Build Reader Site Routes Against SDK

**Files:**

- Modify: `apps/site/package.json`
- Modify: `apps/site/src/app/layout.tsx`
- Modify: `apps/site/src/app/page.tsx`
- Create: `apps/site/src/lib/content-client.ts`
- Create: `apps/site/src/features/home/home-page.tsx`
- Create: `apps/site/src/app/articles/[slug]/page.tsx`
- Create: `apps/site/src/app/categories/[slug]/page.tsx`
- Create: `apps/site/src/app/topics/[slug]/page.tsx`
- Create: `apps/site/src/app/authors/[slug]/page.tsx`
- Create: `apps/site/src/app/preview/page.tsx`
- Create: `apps/site/src/app/rss.xml/route.ts`
- Create: `apps/site/src/app/sitemap.xml/route.ts`
- Modify: `apps/site/src/features/home/home-page.test.tsx`
- Create: `tests/site/routes.test.tsx`

- [ ] **Step 1: Write failing site rendering tests**

Test homepage, article page component, category view, topic view, author view, and preview failure state using DTO fixtures.

- [ ] **Step 2: Run site tests and verify RED**

Run: `pnpm test apps/site/src/features/home/home-page.test.tsx tests/site/routes.test.tsx`
Expected: FAIL because route components are missing.

- [ ] **Step 3: Implement reader site routes**

Use server components for data fetching, SDK client for CMS access, package UI primitives for presentation, metadata functions for SEO, and safe fallback states for SDK errors.

- [ ] **Step 4: Run site tests and verify GREEN**

Run: `pnpm test apps/site/src/features/home/home-page.test.tsx tests/site/routes.test.tsx`
Expected: PASS.

## Task 8: Add Deployment and Environment Validation

**Files:**

- Create: `deployment/env.ts`
- Create: `deployment/docker-compose.yml`
- Create: `deployment/nginx/gaoge-news.conf`
- Create: `deployment/postgres/backup.sh`
- Create: `deployment/postgres/restore-check.sh`
- Create: `tests/root/deployment-config.test.ts`

- [ ] **Step 1: Write failing deployment tests**

Test required env variable names, Docker Compose services `site`, `cms`, and `postgres`, Nginx upstreams, and backup/restore command presence.

- [ ] **Step 2: Run deployment tests and verify RED**

Run: `pnpm test tests/root/deployment-config.test.ts`
Expected: FAIL because deployment files do not exist.

- [ ] **Step 3: Implement deployment files**

Add Compose services with env-file references, PostgreSQL volume, site and cms builds, Nginx template, daily backup script, and restore verification script.

- [ ] **Step 4: Run deployment tests and verify GREEN**

Run: `pnpm test tests/root/deployment-config.test.ts`
Expected: PASS.

## Task 9: Final Verification and Cleanup

**Files:**

- Modify any files required by failing verification commands.

- [ ] **Step 1: Install all dependencies**

Run: `pnpm install`
Expected: lockfile updated and workspace dependencies linked.

- [ ] **Step 2: Run formatting/lint checks**

Run: `pnpm lint`
Expected: no ESLint errors and Prettier check passes.

- [ ] **Step 3: Run type checks**

Run: `pnpm typecheck`
Expected: all workspace packages typecheck.

- [ ] **Step 4: Run tests**

Run: `pnpm test`
Expected: all Vitest suites pass.

- [ ] **Step 5: Run builds**

Run: `pnpm build`
Expected: `apps/site`, `apps/cms`, and packages build successfully; no `apps/api` task exists.

## Self-Review

- Spec coverage: The plan covers the two-service shape, Payload CMS, PostgreSQL/OSS-ready config, shared contracts, SDK, Tailwind/Radix UI primitives, reader routes, preview/revalidation, deployment files, docs, tests, and CI verification.
- Placeholder scan: The plan contains concrete paths, commands, and expected outcomes. It does not defer requirements to unspecified future work.
- Type consistency: Shared DTOs are the contract source; SDK and route tests are sequenced after DTO tests so later tasks depend on exported schemas and types already defined.
