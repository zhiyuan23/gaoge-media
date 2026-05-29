import { createContentClient } from '@gaoge-news/sdk-content-client'

export const getContentClient = () =>
  createContentClient({
    baseUrl: process.env.CMS_URL ?? 'http://localhost:3102',
    previewSecret: process.env.PREVIEW_SECRET,
  })
