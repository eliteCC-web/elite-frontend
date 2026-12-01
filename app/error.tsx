'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { RotateCw, AlertCircle } from 'lucide-react'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4 py-16">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-red-200">
          <AlertCircle size={24} aria-hidden="true" />
        </div>
        <h1 className="t-h1 !text-2xl">Algo salió mal</h1>
        <p className="t-lead mt-3">Ocurrió un error inesperado. Puedes intentarlo de nuevo o volver al inicio.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button onClick={reset} className="btn-primary">
            <RotateCw size={20} aria-hidden="true" />
            Intentar de nuevo
          </button>
          <Link href="/" className="btn-outline">Ir al inicio</Link>
        </div>
        {process.env.NODE_ENV === 'development' && (
          <pre className="mt-8 whitespace-pre-wrap rounded-lg bg-neutral-100 p-4 text-left text-xs text-neutral-600">{error.message}</pre>
        )}
      </div>
    </div>
  )
}
