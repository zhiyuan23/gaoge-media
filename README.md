# gaoge-news

Independent media platform monorepo for the `在场 | SCENE` reader site, CMS, and
content API.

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
