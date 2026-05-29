import { assertRevalidationToken, toContentError } from '@/lib/public-content'

export const POST = async (request: Request) => {
  const token = request.headers.get('x-revalidation-token')

  if (!assertRevalidationToken(token, process.env.REVALIDATION_SECRET ?? '')) {
    return Response.json(toContentError('preview_denied'), { status: 401 })
  }

  return Response.json({ revalidated: true })
}
