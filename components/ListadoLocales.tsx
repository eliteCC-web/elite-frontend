"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { Search, Store as StoreIcon, ConciergeBell, ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react"
import StoreService from "@/services/store.service"
import type { Store } from "@/services/store.service"
import StoreCard from "@/components/StoreCard"
import EncabezadoPagina from "@/components/ui/EncabezadoPagina"
import EmptyState from "@/components/ui/EmptyState"
import { EstadoError, EsqueletoTarjetas } from "@/components/ui/estados"

interface Props {
  tipo: "tiendas" | "servicios"
}

const TEXTOS = {
  tiendas: {
    etiqueta: "Directorio",
    titulo: "Tiendas",
    descripcion: "Los locales del centro comercial: busca por nombre o por número de local.",
    buscar: "Buscar por nombre o número de local",
    vacioTitulo: "Aún no hay tiendas publicadas",
    vacioTexto: "Estamos preparando el directorio de tiendas. Mientras tanto, puedes conocer los servicios y los eventos del centro comercial.",
    vacioAccion: { href: "/servicios", texto: "Ver servicios" },
    icono: StoreIcon,
  },
  servicios: {
    etiqueta: "Directorio",
    titulo: "Servicios",
    descripcion: "Bancos, corresponsales y otros servicios disponibles en el centro comercial.",
    buscar: "Buscar servicios",
    vacioTitulo: "Aún no hay servicios publicados",
    vacioTexto: "Estamos preparando la lista de servicios. Mientras tanto, puedes conocer las tiendas y los eventos del centro comercial.",
    vacioAccion: { href: "/tiendas", texto: "Ver tiendas" },
    icono: ConciergeBell,
  },
} as const

export default function ListadoLocales({ tipo }: Props) {
  const t = TEXTOS[tipo]
  const [items, setItems] = useState<Store[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busqueda, setBusqueda] = useState("")
  const [pagina, setPagina] = useState({ page: 1, totalPages: 0, total: 0 })

  const cargar = useCallback(
    async (page = 1) => {
      try {
        setCargando(true)
        setError(null)
        const r = tipo === "tiendas" ? await StoreService.getStores(page, 12) : await StoreService.getServices(page, 12)
        setItems(r.data)
        setPagina({ page: r.meta.page, totalPages: r.meta.totalPages, total: r.meta.total })
      } catch (err) {
        console.error("Error al cargar el listado:", err)
        setError("Revisa tu conexión e inténtalo de nuevo.")
      } finally {
        setCargando(false)
      }
    },
    [tipo]
  )

  useEffect(() => {
    cargar(1)
  }, [cargar])

  const visibles = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.storeNumber.toLowerCase().includes(q) ||
        s.description?.toLowerCase().includes(q)
    )
  }, [items, busqueda])

  const hayDatos = pagina.total > 0

  return (
    <>
      <EncabezadoPagina etiqueta={t.etiqueta} titulo={t.titulo} descripcion={t.descripcion}>
        {hayDatos && (
          <div className="relative max-w-md">
            <label htmlFor="buscar" className="sr-only">{t.buscar}</label>
            <Search size={20} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" aria-hidden="true" />
            <input
              id="buscar"
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder={t.buscar}
              className="input pl-11"
            />
          </div>
        )}
      </EncabezadoPagina>

      <section className="section">
        <div className="container-modern">
          {cargando ? (
            <EsqueletoTarjetas cantidad={6} />
          ) : error ? (
            <EstadoError mensaje={error} onReintentar={() => cargar(pagina.page)} />
          ) : !hayDatos ? (
            <EmptyState
              icon={t.icono}
              title={t.vacioTitulo}
              description={t.vacioTexto}
              action={
                <Link href={t.vacioAccion.href} className="btn-primary">
                  {t.vacioAccion.texto}
                </Link>
              }
            />
          ) : visibles.length === 0 ? (
            <EmptyState
              icon={Search}
              title={`Sin resultados para «${busqueda}»`}
              description="Prueba con otro nombre o con el número del local."
              action={
                <button onClick={() => setBusqueda("")} className="btn-outline">
                  <X size={20} aria-hidden="true" />
                  Borrar búsqueda
                </button>
              }
            />
          ) : (
            <>
              <p className="t-small mb-4" aria-live="polite">
                {visibles.length} {tipo === "tiendas" ? (visibles.length === 1 ? "tienda" : "tiendas") : visibles.length === 1 ? "servicio" : "servicios"}
              </p>
              <div className="grid-cards">
                {visibles.map((s) => (
                  <StoreCard key={s.id} store={s} />
                ))}
              </div>

              {pagina.totalPages > 1 && (
                <nav className="mt-10 flex items-center justify-center gap-3" aria-label="Paginación">
                  <button
                    onClick={() => cargar(pagina.page - 1)}
                    disabled={pagina.page === 1}
                    className="btn-outline btn-sm"
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                    Anterior
                  </button>
                  <span className="t-small">
                    Página {pagina.page} de {pagina.totalPages}
                  </span>
                  <button
                    onClick={() => cargar(pagina.page + 1)}
                    disabled={pagina.page === pagina.totalPages}
                    className="btn-outline btn-sm"
                  >
                    Siguiente
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>

      {tipo === "tiendas" && (
        <section className="border-t border-neutral-200 bg-neutral-50">
          <div className="container-modern flex flex-col items-start gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="t-h3">¿Quieres un local en Elite?</h2>
              <p className="t-small mt-1">Escríbenos por WhatsApp y te contamos qué locales hay disponibles.</p>
            </div>
            <a
              href="https://wa.me/573177207287?text=Soy%20comerciante,%20estoy%20interesado%20en%20alg%C3%BAn%20local%20para%20mi%20negocio"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              <MessageCircle size={20} aria-hidden="true" />
              Escribir por WhatsApp
            </a>
          </div>
        </section>
      )}
    </>
  )
}
