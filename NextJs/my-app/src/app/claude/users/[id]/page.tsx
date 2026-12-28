import Link from 'next/link'
import { getUser } from '../../_lib/users'

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const user = await getUser(id)

  return (
    <main>
      <h1>{user.name}</h1>
      <dl>
        <dt>Username</dt>
        <dd>{user.username}</dd>
        <dt>Email</dt>
        <dd>{user.email}</dd>
        <dt>Phone</dt>
        <dd>{user.phone}</dd>
        <dt>Website</dt>
        <dd>{user.website}</dd>
        <dt>Company</dt>
        <dd>{user.company?.name}</dd>
      </dl>
      <Link href="/claude/users">Back to users</Link>
    </main>
  )
}
