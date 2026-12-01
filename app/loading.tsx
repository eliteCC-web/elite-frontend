export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white" role="status" aria-live="polite">
      <div className="spinner h-8 w-8" />
      <span className="sr-only">Cargando</span>
    </div>
  )
}
