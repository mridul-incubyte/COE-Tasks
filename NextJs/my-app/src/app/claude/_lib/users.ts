const API_BASE = 'https://jsonplaceholder.typicode.com'

export interface User {
  id: number
  name: string
  username?: string
  email: string
  phone?: string
  website?: string
  company?: { name: string }
}

export async function getUsers(): Promise<User[]> {
  const res = await fetch(`${API_BASE}/users`)
  if (!res.ok) throw new Error('Failed to fetch users')
  return res.json()
}

export async function getUser(id: string): Promise<User> {
  const res = await fetch(`${API_BASE}/users/${id}`)
  if (!res.ok) throw new Error(`Failed to fetch user ${id}`)
  return res.json()
}
