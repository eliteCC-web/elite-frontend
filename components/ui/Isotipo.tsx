'use client'

import ImagenOpcional from './ImagenOpcional'
import { getPublicUrl, cn } from '@/lib/utils'

const LOGOS = {
  /** Símbolo y la palabra "elite" (logo oficial, PNG transparente). */
  completo: { src: 'marca/logo-elite.png', proporcion: 478 / 221 },
  /** Solo el símbolo (el mismo del ícono de la pestaña). */
  simbolo: { src: 'marca/simbolo-elite.png', proporcion: 117 / 160 },
}

/**
 * Logo de Elite. `size` es la altura en píxeles.
 * Si la imagen no carga, muestra una "E" sobre el azul de marca.
 */
export default function Isotipo({
  size = 32,
  variante = 'completo',
  className,
}: {
  size?: number
  variante?: keyof typeof LOGOS
  className?: string
}) {
  const logo = LOGOS[variante]
  return (
    <span
      className={cn('inline-flex shrink-0 items-center justify-center', className)}
      style={{ height: size, width: Math.round(size * logo.proporcion) }}
    >
      <ImagenOpcional
        eager
        src={getPublicUrl(logo.src)}
        alt="Elite"
        className="h-full w-full object-contain"
        fallback={
          <span
            className="flex aspect-square h-full items-center justify-center rounded-lg bg-secondary-500 font-semibold text-white"
            style={{ fontSize: size * 0.5 }}
            aria-label="Elite"
          >
            E
          </span>
        }
      />
    </span>
  )
}
