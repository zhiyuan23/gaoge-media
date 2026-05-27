import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@gaoge-news/ui'

describe('ui package', () => {
  it('renders button and card primitives', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>在场编辑台</CardTitle>
        </CardHeader>
        <CardContent>
          <Button>发布稿件</Button>
        </CardContent>
      </Card>,
    )

    expect(screen.getByText('在场编辑台')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: '发布稿件' }),
    ).toBeInTheDocument()
  })
})
