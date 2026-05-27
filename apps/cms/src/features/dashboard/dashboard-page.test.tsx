import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { DashboardPage } from './dashboard-page'

describe('DashboardPage', () => {
  it('renders the CMS overview cards', () => {
    render(<DashboardPage />)

    expect(screen.getByText('内容后台')).toBeInTheDocument()
    expect(screen.getByText('稿件')).toBeInTheDocument()
    expect(screen.getByText('专题')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '新建稿件' })).toBeInTheDocument()
  })
})
