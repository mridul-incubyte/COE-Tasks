import { test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from '@/app/claude/page'

test('When the Claude page loads, it should render a level 1 heading', () => {
  render(<Page />)
  expect(screen.getByRole('heading', { level: 1, name: 'Claude' })).toBeInTheDocument()
})

test('When the Claude page loads, it should link to the users list page', () => {
  render(<Page />)
  expect(screen.getByRole('link', { name: 'View Users' })).toHaveAttribute('href', '/claude/users')
})
