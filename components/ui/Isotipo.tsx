'use client'

import ImagenOpcional from './ImagenOpcional'
import { getPublicUrl, cn } from '@/lib/utils'

/** Isotipo de Elite (/media/isotipo.png). Si no carga, muestra una "E" sobre el azul de marca. */
export default function Isotipo({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <span className={cn('inline-flex shrink-0 items-center justify-center', className)} style={{ height: size }}>
      <ImagenOpcional
        eager
        src={getPublicUrl('elitecc-web//isotipo.png')}
        alt="Elite"
        className="h-full w-auto max-w-none object-contain"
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
