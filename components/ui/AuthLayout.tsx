import type { ReactNode } from 'react'
import Isotipo from './Isotipo'

/** Estructura común de inicio de sesión y registro. */
export default function AuthLayout({
  titulo, descripcion, children, ancho = 'max-w-md',
}: { titulo: string; descripcion: string; children: ReactNode; ancho?: string }) {
  return (
    <div className="bg-neutral-50 px-4 py-10 sm:py-14">
      <div className={`mx-auto w-full ${ancho}`}>
        <div className="mb-6 text-center">
          <Isotipo size={44} className="mx-auto mb-4" />
          <h1 className="t-h1 !text-[1.625rem]">{titulo}</h1>
          <p className="t-small mt-1.5">{descripcion}</p>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-soft sm:p-7">{children}</div>
      </div>
    </div>
  )
}
