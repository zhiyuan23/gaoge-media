import type { HTMLAttributes } from 'react'

import { cn } from '../lib/cn'

export const Pagination = ({
  className,
  ...props
}: HTMLAttributes<HTMLElement>) => (
  <nav
    aria-label="pagination"
    className={cn('flex items-center justify-center gap-2', className)}
    {...props}
  />
)
