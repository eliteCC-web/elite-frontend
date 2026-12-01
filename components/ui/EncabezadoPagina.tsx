import type { ReactNode } from 'react'

interface EncabezadoPaginaProps {
  etiqueta?: string
  titulo: string
  descripcion?: string
  children?: ReactNode
}

/** Encabezado estándar de las páginas internas: no depende de ninguna imagen. */
export default function EncabezadoPagina({ etiqueta, titulo, descripcion, children }: EncabezadoPaginaProps) {
  return (
    <header className="page-header">
      <div className="page-header-inner">
        {etiqueta && <p className="t-eyebrow mb-2">{etiqueta}</p>}
        <h1 className="t-h1 text-neutral-900">{titulo}</h1>
        {descripcion && <p className="t-lead mt-3 max-w-lectura">{descripcion}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </header>
  )
}
