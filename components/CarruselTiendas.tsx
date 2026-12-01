'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import StoreCard from '@/components/StoreCard'
import type { Store } from '@/services/store.service'

const INTERVALO_MS = 4500

/**
 * Carrusel del directorio en la portada.
 * Recibe las tiendas ya barajadas, para que ningún local quede siempre de primero.
 * Avanza solo, se pausa al pasar el mouse, al tocarlo o al enfocar con teclado,
 * se desliza con el dedo (scroll-snap) y no se mueve solo si el usuario pidió menos movimiento.
 */
export function CarruselTiendas({ tiendas }: { tiendas: Store[] }) {
  const pista = useRef<HTMLDivElement>(null)
  const [pausado, setPausado] = useState(false)
  const [enInicio, setEnInicio] = useState(true)
  const [enFinal, setEnFinal] = useState(false)

  const actualizarBordes = useCallback(() => {
    const el = pista.current
    if (!el) return
    setEnInicio(el.scrollLeft <= 4)
    setEnFinal(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
  }, [])

  const mover = useCallback((dir: 1 | -1) => {
    const el = pista.current
    if (!el) return
    const tarjeta = el.querySelector<HTMLElement>('[data-tarjeta]')
    const paso = tarjeta ? tarjeta.offsetWidth + 16 : el.clientWidth
    const alFinal = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    if (dir === 1 && alFinal) el.scrollTo({ left: 0, behavior: 'smooth' })
    else el.scrollBy({ left: dir * paso, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    actualizarBordes()
    const el = pista.current
    if (!el) return
    el.addEventListener('scroll', actualizarBordes, { passive: true })
    window.addEventListener('resize', actualizarBordes)
    return () => {
      el.removeEventListener('scroll', actualizarBordes)
      window.removeEventListener('resize', actualizarBordes)
    }
  }, [actualizarBordes, tiendas.length])

  useEffect(() => {
    if (pausado) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') mover(1)
    }, INTERVALO_MS)
    return () => window.clearInterval(id)
  }, [pausado, mover])

  const soloUnaVista = enInicio && enFinal

  return (
    <div
      className="relative"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocusCapture={() => setPausado(true)}
      onBlurCapture={() => setPausado(false)}
      onTouchStart={() => setPausado(true)}
    >
      <div
        ref={pista}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
        role="region"
        aria-roledescription="carrusel"
        aria-label="Tiendas del centro comercial"
      >
        {tiendas.map((s) => (
          <div key={s.id} data-tarjeta className="w-[80%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]">
            <StoreCard store={s} />
          </div>
        ))}
      </div>

      {!soloUnaVista && (
        <div className="mt-4 flex justify-start gap-2">
          <button
            type="button"
            onClick={() => mover(-1)}
            disabled={enInicio}
            className="flex size-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-800 shadow-soft transition hover:bg-neutral-50 disabled:opacity-40"
            aria-label="Tiendas anteriores"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => mover(1)}
            className="flex size-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-800 shadow-soft transition hover:bg-neutral-50"
            aria-label="Más tiendas"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}

/** Baraja (Fisher–Yates) para que el orden cambie en cada visita. */
export function barajar<T>(lista: T[]): T[] {
  const a = [...lista]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
