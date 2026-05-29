import type { ContentError } from '@gaoge-news/shared-content'

export class ContentClientError extends Error {
  readonly code: ContentError['code']
  readonly status?: number

  constructor({
    code,
    message,
    status,
  }: ContentError & {
    status?: number
  }) {
    super(message)
    this.name = 'ContentClientError'
    this.code = code
    this.status = status
  }
}
