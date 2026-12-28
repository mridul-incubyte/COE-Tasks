'use client' // Error boundaries must be Client Components

import { useEffect } from 'react'

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div role="alert">
      <h2>Something went wrong while loading this user.</h2>
      <button onClick={() => retry()}>Try again</button>
    </div>
  )
}
