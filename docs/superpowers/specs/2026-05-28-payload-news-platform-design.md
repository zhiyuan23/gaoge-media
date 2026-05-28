# Payload News Platform Design

Date: 2026-05-28

Status: Design approved; written spec pending user review

## Purpose

Build a new CMS system and reader-facing news site in the current monorepo as if starting from a blank project. Existing bootstrap code may be discarded. The first production direction is a reusable news platform foundation, not a brand-specific site and not a full editorial-suite rewrite.

The design uses Payload as the first-stage CMS foundation. Payload Admin provides the initial editor backend, while the reader site remains a separate Next.js application with its own user-facing experience, SEO, caching, and preview routes.

## Confirmed Decisions

- Product shape: two running services, `apps/site` and `apps/cms`.
- CMS foundation: Payload embedded in the CMS Next.js app.
- Reader site: independent Next.js app that consumes public content APIs.
- Database: PostgreSQL.
- Media storage: Aliyun OSS.
- Deployment target: Aliyun lightweight application server.
- First infrastructure shape: Docker Compose for `site`, `cms`, and PostgreSQL on the server; media in OSS.
- Content scope: media-platform foundation with articles, categories, tags, authors, topics, media, placements, SEO, and preview.
- Editorial workflow: `admin`, `editor`, `author` roles with `draft`, `review`, and `published` article states.
- CMS UI: Payload Admin native UI and Payload custom component extension points.
- Reader-site UI: Tailwind CSS v4 with shadcn/ui-style source primitives, using Radix UI for complex accessible interactions.
- Existing `apps/api` NestJS bootstrap is not part of the new design and should be removed during implementation.

## External Basis

This design was checked against current official Payload documentation on 2026-05-28:

- Payload can install into an existing Next.js app and provides a code-first admin and API foundation: https://payloadcms.com/docs/getting-started/what-is-payload
- Payload concepts include the Admin Panel, REST/GraphQL HTTP layer through `@payloadcms/next`, and the server-side Local API: https://payloadcms.com/docs/getting-started/concepts
- Payload Admin is built with React and Next.js App Router and mounts admin/API routes inside the app route tree: https://payloadcms.com/docs/admin/overview
- Payload Admin supports custom React components through Payload config, so the CMS can be extended without replacing the whole admin UI: https://payloadcms.com/docs/admin/components
- Payload installation supports `payload`, `@payloadcms/next`, rich text, image processing, and database adapters: https://payloadcms.com/docs/getting-started/installation
- Payload officially supports MongoDB, Postgres, and SQLite adapters; Postgres fits this project because the first content model has stable entities and relationships: https://payloadcms.com/docs/database/overview
- shadcn/ui is treated as a code-distribution approach for building the project's own component library, not as a black-box component package: https://ui.shadcn.com/docs
- Radix Primitives provide unstyled, accessible interaction primitives with focus management, keyboard navigation, and WAI-ARIA-oriented behavior: https://www.radix-ui.com/primitives/docs

## System Architecture

The first version is a two-service monorepo:

```text
apps/site  -> packages/sdk, packages/shared, packages/ui
apps/cms   -> Payload, PostgreSQL, Aliyun OSS, packages/shared
packages/sdk -> packages/shared
packages/ui  -> packages/shared
packages/shared -> no app/runtime dependencies
```

`apps/site` owns the public reader experience. It renders homepage, article detail pages, category pages, topic pages, author pages, preview pages, RSS, and sitemap output. It does not write content and does not connect to PostgreSQL.

`apps/cms` owns content management and content delivery. It embeds Payload Admin, Payload collections, access control, hooks, upload handling, and public content API routes. Payload Local API is allowed only inside the CMS service. The site calls the CMS over HTTP through `packages/sdk`.

`apps/api` is removed from the first implementation path. Keeping a real NestJS skeleton would contradict the two-service architecture and would encourage future code to reintroduce a third service before there is a concrete need.

## Package Boundaries

`packages/shared` contains runtime-agnostic TypeScript primitives: enums, zod schemas, content state constants, public DTO shapes, and narrow utility functions. It must not import React, Next.js, Payload, database clients, or Node-only request handling code.

`packages/sdk` contains the site-facing client for CMS public content APIs. It builds URLs, applies read tokens or headers when needed, validates responses, normalizes errors, and hides Payload query details from the reader site.

`packages/ui` contains stable React UI primitives shared by the reader site and future custom CMS views. It provides project-owned component source code, not an external black-box design system. It is not used to rewrite Payload Admin internals in the first phase.

## UI Framework Decisions

The first version uses different UI strategies for CMS and reader-site surfaces because they have different goals.

### CMS UI

`apps/cms` uses Payload Admin as the main CMS interface. Payload already provides the admin shell, collection forms, auth screens, list views, edit views, upload UI, and admin routing. The first phase should customize Payload through its supported extension points: admin branding, CSS variables or global styles, custom field components, collection views, dashboard widgets, and small workflow helpers.

The CMS must not introduce Ant Design, MUI, Mantine, or a parallel shadcn-based admin rewrite in the first phase. Adding a second complete admin UI framework would duplicate Payload's built-in admin layer and slow down the core CMS launch.

Payload custom components may use local React code when a specific editor workflow needs it, but those components should stay narrow and should not become a separate CMS application inside Payload Admin.

### Reader Site UI

`apps/site` uses Tailwind CSS v4 for styling and design tokens. It uses shadcn/ui-style components as source-owned primitives, meaning components are copied into `packages/ui`, reviewed, adapted, and maintained as project code.

Radix UI is the preferred low-level primitive layer for complex accessible interactions such as Dialog, Dropdown Menu, Navigation Menu, Popover, Select, Tabs, Tooltip, and mobile Sheet behavior. The reader site should not call Radix directly from feature pages. Instead, `packages/ui` wraps Radix primitives behind project components such as `Dialog`, `DropdownMenu`, `Tabs`, and `NavigationMenu`.

The reason for Radix is practical: it handles difficult interaction behavior such as focus management, keyboard navigation, ARIA attributes, portals, escape handling, and controlled/uncontrolled state while leaving visual design to Tailwind. This keeps the reader site brandable and avoids the strong default visual language of large component suites.

### `packages/ui` Scope

First-phase `packages/ui` should include only primitives needed by the reader site and any small custom CMS extensions:

- layout and typography helpers
- Button, Badge, Card, Separator, Skeleton
- Dialog, Dropdown Menu, Navigation Menu, Popover, Tabs, Tooltip, Sheet
- Pagination
- ArticleCard, TopicCard, AuthorCard, PlacementSection

`packages/ui` should not contain full CMS pages, Payload collection forms, article editor replacements, or business workflow state machines.

## Content Model

### `articles`

Primary article model. Fields:

- title
- slug
- excerpt
- cover image
- rich text body
- status: `draft`, `review`, `published`
- author relationship
- category relationship
- tags relationship
- topics relationship
- SEO fields
- published time

Article URLs are slug-based. Public APIs return only `published` articles unless the request is a valid preview request.

### `categories`

Content sections. First version uses flat categories by default to avoid premature navigation-tree complexity. A later migration can add parent-child category relationships if real editorial needs appear.

### `tags`

Lightweight labels for aggregation, filtering, and related article matching.

### `authors`

Editorial author profiles with name, slug, avatar, bio, and optional social links. Authors may be connected to CMS users later, but they are not the same concept in the first version.

### `topics`

专题 / feature collections. Fields include title, slug, description, cover image, SEO fields, and a manually ordered article list.

### `media`

Payload upload collection backed by Aliyun OSS. It stores article covers, inline images, author avatars, topic images, and placement artwork.

### `placements`

Recommendation and homepage placement model. It controls homepage hero items, editor picks, featured topics, and category-specific recommendations. This prevents display decisions from being scattered across article fields.

### `users`

Payload auth collection with `admin`, `editor`, and `author` roles.

### `siteSettings`

Global settings for site name, default SEO, navigation categories, footer content, and social links.

## Editorial Workflow

Roles:

- `admin`: manages all content, users, site settings, placements, and media.
- `editor`: creates and edits content, manages taxonomy and placements, and publishes reviewed articles.
- `author`: creates and edits own articles and submits them for review.

Article states:

- `draft`: internal editing state, never public.
- `review`: submitted for editorial review, never public.
- `published`: public and eligible for homepage, category, topic, RSS, and sitemap output.

Access control lives in Payload collection access rules. State-transition checks also run in hooks for critical operations, so users cannot bypass UI restrictions by calling APIs directly.

## Preview Flow

Payload Admin generates preview links to the reader site. The reader site exposes a preview route that accepts a signed token or shared secret and then fetches unpublished article data through a restricted CMS endpoint.

Public site routes fetch only published content. Preview failures return safe errors and do not expose Payload internals.

After publication, a Payload hook requests cache revalidation from the reader site by slug. If the deployment target cannot support remote revalidation reliably in the first implementation, the fallback is short TTL caching for public content.

## Reader Site Information Architecture

Core routes:

- `/`: homepage with hero, latest articles, editor picks, featured topics, and category sections.
- `/articles/[slug]`: article detail page with SEO, author, body, tags, topic links, and related articles.
- `/categories/[slug]`: paginated category article list.
- `/topics/[slug]`: topic landing page with description, cover, and manually ordered articles.
- `/authors/[slug]`: author profile and article list.
- `/preview`: signed preview route for unpublished content.
- `/sitemap.xml`: SEO sitemap.
- `/rss.xml`: RSS feed.

Search is not a first-phase requirement. A `/search` route may be reserved later, but no search engine, recommendation engine, or indexing pipeline is introduced in this design.

## Data Flow

Public read path:

```text
Browser -> apps/site -> packages/sdk -> apps/cms Payload public API -> PostgreSQL / OSS
```

CMS authoring path:

```text
Editor -> Payload Admin in apps/cms -> Payload collections/hooks -> PostgreSQL / OSS
```

Preview path:

```text
Payload Admin -> signed preview URL -> apps/site /preview -> restricted CMS preview endpoint
```

The reader site never imports CMS internals and never connects to PostgreSQL directly.

## Error Handling

`packages/sdk` normalizes these cases:

- content not found
- content exists but is not public
- CMS service unavailable
- CMS response schema mismatch
- authentication or preview token failure

The reader site renders product-level fallback states. It must not leak stack traces, Payload collection names beyond public route needs, database errors, or secret configuration values.

## Deployment Design

First production target uses an Aliyun lightweight application server:

- Nginx handles HTTPS, domain routing, compression, and basic security headers.
- `site` runs as a Docker container.
- `cms` runs as a Docker container.
- PostgreSQL runs as a Docker container with a persistent volume.
- Media uploads go to Aliyun OSS.

Suggested domain split:

- Public site: `www.<domain>`
- CMS admin and content API: `cms.<domain>` or `admin.<domain>`

Actual domains are environment-specific and are configured through environment variables.

Required production configuration:

- `DATABASE_URL`
- `PAYLOAD_SECRET`
- `SITE_URL`
- `CMS_URL`
- `PREVIEW_SECRET`
- `OSS_REGION`
- `OSS_BUCKET`
- `OSS_ACCESS_KEY_ID`
- `OSS_ACCESS_KEY_SECRET`

Because PostgreSQL starts on the lightweight server instead of RDS, the first implementation must include daily backup, retention policy, and at least one documented restore verification.

## Testing and Verification

Root commands remain:

- `pnpm dev`
- `pnpm build`
- `pnpm test`
- `pnpm lint`
- `pnpm lint:fix`
- `pnpm typecheck`
- `pnpm clean`

CI must run lint, typecheck, tests, and build before deployment.

First-phase tests cover:

- workspace package boundaries
- shared schemas and DTO compatibility
- SDK URL building, response validation, and error normalization
- Payload collection config smoke tests
- access-control rules for author/editor/admin paths
- UI primitive smoke tests for project-owned `packages/ui` components
- reader site rendering for homepage, article page, category page, topic page, author page, and preview failure state
- deployment config validation for required environment variables

## Out of Scope

The first phase does not include:

- full custom CMS replacement
- multi-level editorial approval
- complex RBAC beyond `admin`, `editor`, and `author`
- collaborative editing
- version comparison workbench
- comments
- search engine integration
- recommendation system
- multi-tenant or multi-brand architecture
- message notifications
- deep coupling with the old Gaoge main repository

## Documentation Updates Required During Implementation

Implementation must update `AGENTS.md` because the repository direction changes from `site + cms + api` to `site + cms`, with Payload serving as the CMS and content API foundation.

Implementation must also update README, workspace scripts, tests, and any bootstrap docs that still describe `apps/api` or NestJS as part of the first production path.

## Implementation Planning Notes

The implementation plan should be sequenced as:

1. Reset workspace shape and documentation to `site + cms`.
2. Add Payload CMS app with PostgreSQL and OSS-ready media configuration.
3. Define shared content contracts and SDK.
4. Establish the Tailwind v4 and project-owned `packages/ui` foundation for the reader site.
5. Build reader site routes against the SDK.
6. Add preview and publish revalidation.
7. Add Docker Compose, Nginx template, environment validation, and backup scripts.
8. Add tests and CI verification.

Each phase should keep the application runnable and should avoid implementing out-of-scope editorial-suite features.
