import { vi, test, expect, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from '@/app/claude/users/page'

afterEach(() => {
  vi.unstubAllGlobals()
})

const users = [
  { id: 1, name: 'Leanne Graham', email: 'leanne@april.biz' },
  { id: 2, name: 'Ervin Howell', email: 'ervin@melissa.tv' },
]

test('When the users list page loads, it should fetch users from the public API', async () => {
  const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => users })
  vi.stubGlobal('fetch', fetchMock)

  await Page()

  expect(fetchMock).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users')
})

test('When the users are fetched, it should render a heading and one list item per user', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => users }))

  render(await Page())

  expect(screen.getByRole('heading', { level: 1, name: 'Users' })).toBeInTheDocument()
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
})

test('When the users are fetched, each user should link to their detail page', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => users }))

  render(await Page())

  expect(screen.getByRole('link', { name: 'Leanne Graham' })).toHaveAttribute('href', '/claude/users/1')
  expect(screen.getByRole('link', { name: 'Ervin Howell' })).toHaveAttribute('href', '/claude/users/2')
})
