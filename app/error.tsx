'use client'

import { useEffect } from 'react'
import { ErrorMessage } from '@/components/ErrorMessage'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.log('[v0] Page error:', error.message)
  }, [error])

  return (
    <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-24 sm:px-6">
      <ErrorMessage
        message="Sahifani yuklashda kutilmagan xatolik yuz berdi."
        onRetry={reset}
      />
    </div>
  )
}
