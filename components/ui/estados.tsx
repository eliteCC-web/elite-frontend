import { AlertCircle, RotateCw } from 'lucide-react'

/** Error de carga: mensaje claro y una acción para reintentar. */
export function EstadoError({ mensaje, onReintentar }: { mensaje: string; onReintentar?: () => void }) {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center"
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-red-600 ring-1 ring-red-200">
        <AlertCircle size={24} aria-hidden="true" />
      </div>
      <p className="t-h3 text-neutral-900">No pudimos cargar la información</p>
      <p className="t-small mt-1.5">{mensaje}</p>
      {onReintentar && (
        <button onClick={onReintentar} className="btn-outline btn-sm mt-5">
          <RotateCw size={16} aria-hidden="true" />
          Intentar de nuevo
        </button>
      )}
    </div>
  )
}

/** Marcadores de posición mientras cargan las tarjetas (mismo formato que las tarjetas reales). */
export function EsqueletoTarjetas({ cantidad = 3 }: { cantidad?: number }) {
  return (
    <div className="grid-cards" aria-busy="true" aria-label="Cargando">
      {Array.from({ length: cantidad }).map((_, i) => (
        <div key={i} className="card hover:shadow-soft">
          <div className="loading-skeleton aspect-[4/3] w-full rounded-none" />
          <div className="space-y-3 p-5">
            <div className="loading-skeleton h-5 w-2/3" />
            <div className="loading-skeleton h-4 w-full" />
            <div className="loading-skeleton h-4 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  )
}
