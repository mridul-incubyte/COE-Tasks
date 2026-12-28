import Link from 'next/link'
import { getUsers } from '../_lib/users'

export default async function Page() {
  const users = await getUsers()

  return (
    <main>
      <h1>Users</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <Link href={`/claude/users/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
