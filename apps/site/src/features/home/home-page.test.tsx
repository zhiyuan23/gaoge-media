import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { HomePage } from './home-page'

describe('HomePage', () => {
  it('renders the brand, hero copy, and article list', () => {
    render(<HomePage />)

    expect(screen.getByText('在场 | SCENE')).toBeInTheDocument()
    expect(
      screen.getByText('独立媒体品牌，面向新闻、专题与人物写作'),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '进入文章' })).toBeInTheDocument()
  })
})
