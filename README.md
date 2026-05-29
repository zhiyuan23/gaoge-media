# gaoge-news

Independent media platform monorepo for the reader site and Payload-powered CMS.

## Applications

- `apps/site`: reader-facing Next.js site
- `apps/cms`: Payload Admin, content collections, and public content APIs

## Shared Packages

- `packages/shared/content`: shared content schemas and types
- `packages/sdk/content-client`: shared API client helpers
- `packages/ui`: shared React UI primitives

## Runtime Shape

The first production path runs two services:

- `site`: renders public pages and reads content through the SDK over HTTP
- `cms`: embeds Payload Admin, PostgreSQL-backed collections, preview APIs, and public read APIs

The reader site must not import CMS internals or connect to PostgreSQL directly.

## Commands

```bash
pnpm install
pnpm dev
pnpm build
pnpm test
pnpm lint
pnpm typecheck
pnpm build
```

## Local Environment

Next.js loads environment files from each app directory. For local CMS
development, create a PostgreSQL database named `gaoge_news` or use a local
PostgreSQL role that can create databases, then copy the CMS example:

```bash
cp apps/cms/.env.example apps/cms/.env.local
```

The default local `DATABASE_URL` is:

```text
postgresql://localhost:5432/gaoge_news
```

If your local PostgreSQL requires a username and password, update
`apps/cms/.env.local` accordingly before running `pnpm dev`.
