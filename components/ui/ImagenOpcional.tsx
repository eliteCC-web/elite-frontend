'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ImagenOpcionalProps {
  src?: string | null
  alt?: string
  className?: string
  /** Qué mostrar si la imagen no existe o falla. Por defecto, nada (el fondo del contenedor queda visible). */
  fallback?: ReactNode
  /** Carga inmediata (logo y elementos visibles al abrir la página). */
  eager?: boolean
  srcSet?: string
  sizes?: string
  width?: number
  height?: number
}

/**
 * Imagen que nunca muestra el icono de imagen rota:
 * aparece con un fundido cuando carga y desaparece si el archivo no existe.
 * Pensada para imágenes de marca que pueden aún no estar subidas.
 */
export default function ImagenOpcional({ src, alt = '', className, fallback = null, eager = false, srcSet, sizes, width, height }: ImagenOpcionalProps) {
  const [estado, setEstado] = useState<'cargando' | 'ok' | 'error'>(src ? 'cargando' : 'error')
  const ref = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (!src) {
      setEstado('error')
      return
    }
    const img = ref.current
    if (img && img.complete) setEstado(img.naturalWidth > 0 ? 'ok' : 'error')
  }, [src])

  if (!src || estado === 'error') return <>{fallback}</>

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setEstado('ok')}
      onError={() => setEstado('error')}
      className={cn('transition-opacity duration-300', estado === 'ok' ? 'opacity-100' : 'opacity-0', className)}
    />
  )
}
