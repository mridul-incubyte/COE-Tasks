import Link from 'next/link'

export default function Page() {
  return (
    <main>
      <h1>Claude</h1>
      <p>Users fetched from the JSONPlaceholder public API.</p>
      <Link href="/claude/users">View Users</Link>
    </main>
  )
}
