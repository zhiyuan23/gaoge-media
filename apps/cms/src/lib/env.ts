export const requiredCmsEnvKeys = [
  'DATABASE_URL',
  'PAYLOAD_SECRET',
  'SITE_URL',
  'CMS_URL',
  'PREVIEW_SECRET',
  'REVALIDATION_SECRET',
  'OSS_REGION',
  'OSS_BUCKET',
  'OSS_ACCESS_KEY_ID',
  'OSS_ACCESS_KEY_SECRET',
] as const

export type RequiredCmsEnvKey = (typeof requiredCmsEnvKeys)[number]

const localCmsURLPattern =
  /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/

export const getRequiredCmsEnvValue = (
  key: RequiredCmsEnvKey,
  env: NodeJS.ProcessEnv = process.env,
) => {
  const value = env[key]

  if (!value) {
    throw new Error(`Missing required CMS environment variable: ${key}`)
  }

  return value
}

export const getCmsEnv = (env: NodeJS.ProcessEnv = process.env) => {
  const missing = requiredCmsEnvKeys.filter((key) => !env[key])

  return {
    missing,
    values: Object.fromEntries(
      requiredCmsEnvKeys.map((key) => [key, env[key] ?? '']),
    ) as Record<RequiredCmsEnvKey, string>,
  }
}

export const getCmsServerURL = (env: NodeJS.ProcessEnv = process.env) => {
  const value = env.CMS_URL

  if (env.NODE_ENV === 'production') {
    return getRequiredCmsEnvValue('CMS_URL', env)
  }

  if (value && !localCmsURLPattern.test(value)) {
    return value
  }

  return undefined
}

export const getCmsAllowedOrigins = (env: NodeJS.ProcessEnv = process.env) => {
  if (env.NODE_ENV !== 'production') {
    return '*' as const
  }

  return getCmsConfiguredOrigins(env)
}

export const getCmsConfiguredOrigins = (
  env: NodeJS.ProcessEnv = process.env,
) => {
  return [
    getRequiredCmsEnvValue('SITE_URL', env),
    getRequiredCmsEnvValue('CMS_URL', env),
  ]
}
