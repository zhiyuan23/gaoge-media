import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { buildConfig, type Config } from 'payload'
import sharp from 'sharp'

import { Articles } from './collections/articles'
import { Authors } from './collections/authors'
import { Categories } from './collections/categories'
import { Media } from './collections/media'
import { Placements } from './collections/placements'
import { Tags } from './collections/tags'
import { Topics } from './collections/topics'
import { Users } from './collections/users'
import { SiteSettings } from './globals/site-settings'
import {
  getCmsAllowedOrigins,
  getCmsConfiguredOrigins,
  getCmsServerURL,
  getRequiredCmsEnvValue,
} from './lib/env'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const payloadConfig: Config = {
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' - Gaoge News CMS',
    },
  },
  collections: [
    Users,
    Media,
    Articles,
    Categories,
    Tags,
    Authors,
    Topics,
    Placements,
  ],
  cors: getCmsAllowedOrigins(),
  csrf: process.env.NODE_ENV === 'production' ? getCmsConfiguredOrigins() : [],
  db: postgresAdapter({
    pool: {
      connectionString: getRequiredCmsEnvValue('DATABASE_URL'),
    },
  }),
  editor: lexicalEditor(),
  globals: [SiteSettings],
  plugins: [
    s3Storage({
      bucket: process.env.OSS_BUCKET || 'gaoge-news-media',
      collections: {
        media: {
          prefix: 'media',
        },
      },
      config: {
        credentials: {
          accessKeyId: process.env.OSS_ACCESS_KEY_ID || 'local-access-key',
          secretAccessKey:
            process.env.OSS_ACCESS_KEY_SECRET || 'local-secret-key',
        },
        endpoint: process.env.OSS_ENDPOINT,
        forcePathStyle: false,
        region: process.env.OSS_REGION || 'oss-cn-hangzhou',
      },
      disableLocalStorage: true,
      enabled: Boolean(
        process.env.OSS_BUCKET &&
        process.env.OSS_ACCESS_KEY_ID &&
        process.env.OSS_ACCESS_KEY_SECRET,
      ),
    }),
  ],
  secret: process.env.PAYLOAD_SECRET || 'development-payload-secret',
  serverURL: getCmsServerURL(),
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
}

export default buildConfig(payloadConfig)
