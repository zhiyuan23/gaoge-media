export const requiredDeploymentEnvKeys = [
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

export const validateDeploymentEnv = (env: NodeJS.ProcessEnv) =>
  requiredDeploymentEnvKeys.filter((key) => !env[key])
