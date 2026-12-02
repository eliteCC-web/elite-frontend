"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { Search, CalendarDays, X } from "lucide-react"
import EventService, { type Event } from "@/services/event.service"
import EventCard from "@/components/EventCard"
import EncabezadoPagina from "@/components/ui/EncabezadoPagina"
import EmptyState from "@/components/ui/EmptyState"
import { EstadoError, EsqueletoTarjetas } from "@/components/ui/estados"

export default function EventosPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busqueda, setBusqueda] = useState("")

  const cargar = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const r = await EventService.getAllEvents(1, 50)
      setEvents(r.data)
    } catch (err) {
      console.error("Error fetching events:", err)
      setError("Revisa tu conexión e inténtalo de nuevo.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    cargar()
  }, [cargar])

  const { proximos, pasados } = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    const filtrados = events.filter(
      (e) => !q || e.name.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)
    )
    const ahora = new Date()
    const porFecha = (a: Event, b: Event) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    return {
      proximos: filtrados.filter((e) => new Date(e.endDate) >= ahora).sort(porFecha),
      pasados: filtrados.filter((e) => new Date(e.endDate) < ahora).sort((a, b) => porFecha(b, a)),
    }
  }, [events, busqueda])

  const hayEventos = events.length > 0
  const sinResultados = hayEventos && proximos.length === 0 && pasados.length === 0

  return (
    <>
      <EncabezadoPagina
        etiqueta="Agenda"
        titulo="Eventos"
        descripcion="Actividades y eventos del centro comercial."
      >
        {hayEventos && (
          <div className="relative max-w-md">
            <label htmlFor="buscar-eventos" className="sr-only">Buscar eventos</label>
            <Search size={20} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" aria-hidden="true" />
            <input
              id="buscar-eventos"
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar eventos"
              className="input pl-11"
            />
          </div>
        )}
      </EncabezadoPagina>

      <div className="section">
        <div className="container-modern space-y-8">
          {loading ? (
            <EsqueletoTarjetas cantidad={3} />
          ) : error ? (
            <EstadoError mensaje={error} onReintentar={cargar} />
          ) : !hayEventos ? (
            <EmptyState
              icon={CalendarDays}
              title="No hay eventos programados"
              description="Cuando se publique un evento nuevo, lo verás aquí con su fecha, hora y lugar."
            />
          ) : sinResultados ? (
            <EmptyState
              icon={Search}
              title={`Sin resultados para «${busqueda}»`}
              description="Prueba con otra palabra."
              action={
                <button onClick={() => setBusqueda("")} className="btn-outline">
                  <X size={20} aria-hidden="true" />
                  Borrar búsqueda
                </button>
              }
            />
          ) : (
            <>
              {proximos.length > 0 ? (
                <section aria-labelledby="proximos">
                  <h2 id="proximos" className="t-h2 mb-5">Próximos eventos</h2>
                  <div className="grid-cards">
                    {proximos.map((e) => (
                      <EventCard key={e.id} event={e} isFeatured={e.isFeatured} />
                    ))}
                  </div>
                </section>
              ) : pasados.length === 0 ? (
                <EmptyState
                  icon={CalendarDays}
                  title="No hay eventos próximos"
                  description="Por ahora no hay nada programado."
                />
              ) : (
                /* Sin próximos: un aviso corto y el historial enseguida, para que la página no parezca vacía */
                <p className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-600">
                  <CalendarDays size={20} className="shrink-0 text-neutral-400" aria-hidden="true" />
                  Pronto anunciaremos nuevos eventos. Mientras tanto, mira lo que hemos vivido en Elite.
                </p>
              )}
              {pasados.length > 0 && (
                <section aria-labelledby="pasados">
                  <h2 id="pasados" className="t-h2 mb-5">{proximos.length > 0 ? "Eventos anteriores" : "Lo que hemos vivido"}</h2>
                  <div className="grid-cards">
                    {pasados.map((e) => (
                      <EventCard key={e.id} event={e} />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </div>
    </>
  )
}
