import { vi, test, expect, afterEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Page from '@/app/claude/users/[id]/page'
import Loading from '@/app/claude/users/[id]/loading'
import ErrorPage from '@/app/claude/users/[id]/error'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

const user = {
  id: 1,
  name: 'Leanne Graham',
  username: 'Bret',
  email: 'leanne@april.biz',
  phone: '1-770-736-8031',
  website: 'hildegard.org',
  company: { name: 'Romaguera-Crona' },
}

const params = (id: string) => Promise.resolve({ id })

test('When the detail page loads, it should fetch the user by id from the public API', async () => {
  const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => user })
  vi.stubGlobal('fetch', fetchMock)

  await Page({ params: params('1') })

  expect(fetchMock).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users/1')
})

test('When the user is fetched, it should render the user details', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => user }))

  render(await Page({ params: params('1') }))

  expect(screen.getByRole('heading', { level: 1, name: 'Leanne Graham' })).toBeInTheDocument()
  expect(screen.getByText('leanne@april.biz')).toBeInTheDocument()
  expect(screen.getByText('1-770-736-8031')).toBeInTheDocument()
  expect(screen.getByText('Romaguera-Crona')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Back to users' })).toHaveAttribute('href', '/claude/users')
})

test('When the API responds with an error status, the detail page should throw', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({}) }))

  await expect(Page({ params: params('1') })).rejects.toThrow('Failed to fetch user 1')
})

test('When the detail page is loading, it should render a loading state', () => {
  render(<Loading />)

  expect(screen.getByRole('status')).toHaveTextContent('Loading user...')
})

test('When the detail page errors, it should render an error message', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})

  render(<ErrorPage error={new Error('boom')} retry={() => {}} />)

  expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong while loading this user.')
})

test('When the user clicks Try again on the error state, it should call retry', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  const retry = vi.fn()

  render(<ErrorPage error={new Error('boom')} retry={retry} />)
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))

  expect(retry).toHaveBeenCalledOnce()
})
