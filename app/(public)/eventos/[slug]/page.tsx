"use client"

import { useCallback, useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, CalendarDays, Clock, MapPin, Users, Mail, Share2, Check, X, CheckCircle2 } from "lucide-react"
import EventService from "@/services/event.service"
import type { Event } from "@/services/event.service"
import { useAuth } from "@/hooks/useAuth"
import ImagenOpcional from "@/components/ui/ImagenOpcional"
import EmptyState from "@/components/ui/EmptyState"
import { EstadoError } from "@/components/ui/estados"
import { cn } from "@/lib/utils"

const precioTexto = (p: number) =>
  p === 0 ? "Entrada gratis" : new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(p)
const fechaLarga = (iso: string) =>
  new Date(iso).toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
const hora = (iso: string) => new Date(iso).toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" })

export default function EventDetailPage() {
  const params = useParams()
  const { isAuthenticated } = useAuth()
  const [event, setEvent] = useState<Event | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [noExiste, setNoExiste] = useState(false)
  const [showRegistrationModal, setShowRegistrationModal] = useState(false)
  const [registrationLoading, setRegistrationLoading] = useState(false)
  const [registrationError, setRegistrationError] = useState<string | null>(null)
  const [registrationSuccess, setRegistrationSuccess] = useState(false)
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" })
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [copiado, setCopiado] = useState(false)

  const slug = params.slug as string

  const cargar = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      setNoExiste(false)
      setEvent(await EventService.getEventBySlug(slug))
    } catch (err: any) {
      console.error("Error fetching event:", err)
      if (err?.response?.status === 404) setNoExiste(true)
      else setError("Revisa tu conexión e inténtalo de nuevo.")
    } finally {
      setLoading(false)
    }
  }, [slug])

  useEffect(() => {
    if (slug) cargar()
  }, [slug, cargar])

  const getEventImages = (e: Event) => {
    const images: string[] = []
    if (e.imageUrl) images.push(e.imageUrl)
    if (e.images && e.images.length > 0) images.push(...e.images)
    return images
  }

  const isUpcoming = () => !!event && new Date(event.startDate) > new Date()
  const isUnlimited = () => !!event && (event.capacity === 0 || event.capacity === null)
  const getCuposPercentage = (registered: number, capacity: number) =>
    capacity === 0 ? 0 : Math.round((registered / capacity) * 100)
  const canRegister = () => {
    if (!event || !isUpcoming()) return false
    if (isUnlimited()) return true
    return event.registeredCount < event.capacity
  }

  const handleRegister = () => {
    if (!event) return
    if (!isAuthenticated) {
      window.location.href = "/login"
      return
    }
    setShowRegistrationModal(true)
    setRegistrationError(null)
    setRegistrationSuccess(false)
    setFormData({ name: "", phone: "", email: "" })
  }

  const handleSubmitRegistration = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!event) return
    setRegistrationLoading(true)
    setRegistrationError(null)
    try {
      await EventService.registerForEvent(event.id, {
        eventId: event.id,
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
      })
      setRegistrationSuccess(true)
      setShowRegistrationModal(false)
      const updatedEvent = await EventService.getEventBySlug(event.slug)
      setEvent(updatedEvent)
    } catch (err: any) {
      console.error("Error registering for event:", err)
      setRegistrationError(err.response?.data?.message || "No se pudo completar el registro. Inténtalo de nuevo.")
    } finally {
      setRegistrationLoading(false)
    }
  }

  const compartir = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: event?.name, url })
      else {
        await navigator.clipboard.writeText(url)
        setCopiado(true)
        setTimeout(() => setCopiado(false), 2000)
      }
    } catch {
      /* cancelado */
    }
  }

  const volver = (
    <Link href="/eventos" className="mb-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900">
      <ArrowLeft size={16} aria-hidden="true" />
      Volver a eventos
    </Link>
  )

  if (loading) {
    return (
      <div className="container-modern py-10" aria-busy="true">
        <div className="loading-skeleton mb-6 h-5 w-32" />
        <div className="loading-skeleton mb-4 h-9 w-2/3" />
        <div className="loading-skeleton aspect-[16/7] w-full" />
      </div>
    )
  }
  if (error) {
    return (
      <div className="container-modern py-12">
        {volver}
        <EstadoError mensaje={error} onReintentar={cargar} />
      </div>
    )
  }
  if (noExiste || !event) {
    return (
      <div className="container-modern py-12">
        {volver}
        <EmptyState
          icon={CalendarDays}
          title="No encontramos este evento"
          description="Puede que el enlace esté desactualizado o que el evento ya no esté publicado."
          action={<Link href="/eventos" className="btn-primary">Ver todos los eventos</Link>}
        />
      </div>
    )
  }

  const imagenes = getEventImages(event)
  const precio = Number(event.price) || 0
  const pct = getCuposPercentage(event.registeredCount, event.capacity)
  const d = new Date(event.startDate)

  return (
    <>
      <header className="page-header">
        <div className="page-header-inner !pb-8">
          {volver}
          <div className="flex flex-wrap items-center gap-2">
            <span className={cn("badge", isUpcoming() ? "badge-success" : "bg-neutral-200 text-neutral-700")}>
              {isUpcoming() ? "Próximo" : "Finalizado"}
            </span>
            {event.isFeatured && <span className="badge badge-primary">Destacado</span>}
          </div>
          <h1 className="t-h1 mt-3">{event.name}</h1>
          <p className="t-lead mt-2">Organiza {event.organizer}</p>
        </div>
      </header>

      <section className="section">
        <div className="container-modern grid gap-8 lg:grid-cols-3 lg:gap-10">
          <div className="min-w-0 space-y-8 lg:col-span-2">
            {/* Imagen o, si aún no hay, bloque con la fecha */}
            <div>
              <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl bg-secondary-500">
                <div className="text-center text-white" aria-hidden="true">
                  <p className="text-6xl font-semibold leading-none">{d.getDate()}</p>
                  <p className="mt-2 uppercase tracking-widest text-white/75">
                    {d.toLocaleDateString("es-CO", { month: "long", year: "numeric" })}
                  </p>
                </div>
                {/* Contain sobre fondo oscuro: las fotos verticales y los afiches se ven completos, sin recortar texto */}
                <ImagenOpcional src={imagenes[selectedImageIndex]} alt={event.name} className="absolute inset-0 h-full w-full bg-neutral-900 object-contain" />
              </div>
              {imagenes.length > 1 && (
                <ul className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {imagenes.map((img, i) => (
                    <li key={img + i}>
                      <button
                        onClick={() => setSelectedImageIndex(i)}
                        aria-label={`Ver imagen ${i + 1}`}
                        aria-current={i === selectedImageIndex}
                        className={cn(
                          "h-16 w-24 overflow-hidden rounded-lg border-2 bg-neutral-100",
                          i === selectedImageIndex ? "border-secondary-500" : "border-transparent hover:border-neutral-300"
                        )}
                      >
                        <ImagenOpcional src={img} alt="" className="h-full w-full object-cover" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <section>
              <h2 className="t-h2 mb-3">Sobre el evento</h2>
              <div className="max-w-lectura space-y-4 leading-relaxed text-neutral-700">
                <p>{event.description}</p>
                {event.longDescription && <p>{event.longDescription}</p>}
              </div>
            </section>

            <section>
              <h2 className="t-h2 mb-4">Datos del evento</h2>
              <dl className="grid gap-4 sm:grid-cols-2">
                {[
                  { i: CalendarDays, t: "Fecha", v: fechaLarga(event.startDate) },
                  { i: Clock, t: "Horario", v: `${hora(event.startDate)} – ${hora(event.endDate)}` },
                  { i: MapPin, t: "Lugar", v: event.location },
                  ...(isUpcoming() ? [{ i: Users, t: "Cupos", v: isUnlimited() ? "Sin límite de cupos" : `${event.registeredCount} de ${event.capacity} inscritos` }] : []),
                ].map(({ i: Icono, t, v }) => (
                  <div key={t} className="flex gap-3 rounded-xl border border-neutral-200 p-4">
                    <Icono size={20} className="mt-0.5 text-neutral-400" aria-hidden="true" />
                    <div>
                      <dt className="text-sm text-neutral-500">{t}</dt>
                      <dd className="font-medium text-neutral-900">{v}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              {isUpcoming() && !isUnlimited() && (
                <div className="mt-5">
                  <div className="mb-1.5 flex justify-between text-sm text-neutral-600">
                    <span>Ocupación</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-neutral-200" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                    <div className="h-2 rounded-full bg-secondary-500" style={{ width: `${Math.min(pct, 100)}%` }} />
                  </div>
                </div>
              )}
            </section>
          </div>

          <aside className="lg:col-span-1">
            <div className="space-y-4 lg:sticky lg:top-24">
              <div className="card p-5 hover:shadow-soft">
                {isUpcoming() ? (
                  <>
                    <h2 className="t-h3 mb-4">Inscripción</h2>
                <dl className="mb-5 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-neutral-600">Precio</dt>
                    <dd className="font-semibold">{precioTexto(precio)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-neutral-600">Cupos disponibles</dt>
                    <dd className="font-semibold">{isUnlimited() ? "Sin límite" : Math.max(event.capacity - event.registeredCount, 0)}</dd>
                  </div>
                </dl>

                {precio > 0 && (
                  <p className="mb-5 rounded-lg bg-neutral-50 p-3 text-sm text-neutral-600">
                    Para eventos con costo, comunícate directamente con el organizador.
                    {event.contactEmail && <span className="mt-1 block font-medium text-neutral-800">{event.contactEmail}</span>}
                  </p>
                )}

                <button onClick={handleRegister} disabled={!canRegister()} className="btn-primary btn-block">
                  {canRegister() ? "Inscribirme" : isUpcoming() ? "Cupos agotados" : "Evento finalizado"}
                </button>
                {!isAuthenticated && canRegister() && (
                  <p className="mt-2 text-center text-xs text-neutral-500">Necesitas iniciar sesión para inscribirte.</p>
                )}
                  </>
                ) : (
                  <p className="mb-4 text-sm text-neutral-600">Este evento ya pasó. Mira las fotos y compártelo.</p>
                )}
                <button onClick={compartir} className={cn("btn-outline btn-block", isUpcoming() && "mt-3")}>
                  {copiado ? <Check size={20} aria-hidden="true" /> : <Share2 size={20} aria-hidden="true" />}
                  {copiado ? "Enlace copiado" : "Compartir"}
                </button>
              </div>

              <div className="card p-5 hover:shadow-soft">
                <h2 className="t-h3 mb-2">Organizador</h2>
                <p className="text-sm text-neutral-700">{event.organizer}</p>
                {event.contactEmail && (
                  <a href={`mailto:${event.contactEmail}`} className="mt-2 inline-flex min-h-[44px] items-center gap-2 break-all text-sm text-secondary-500 hover:underline">
                    <Mail size={16} aria-hidden="true" />
                    {event.contactEmail}
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {showRegistrationModal && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="titulo-inscripcion">
          <div className="modal-content p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <h2 id="titulo-inscripcion" className="t-h2 !text-xl">Inscripción: {event.name}</h2>
              <button onClick={() => setShowRegistrationModal(false)} aria-label="Cerrar" className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100">
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {registrationError && <div role="alert" className="alert alert-error mb-4">{registrationError}</div>}

            <form onSubmit={handleSubmitRegistration} className="space-y-4">
              <div className="form-group">
                <label htmlFor="name" className="form-label">Nombre completo</label>
                <input id="name" type="text" required autoComplete="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input" />
              </div>
              <div className="form-group">
                <label htmlFor="phone" className="form-label">Teléfono</label>
                <input id="phone" type="tel" required autoComplete="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="input" />
              </div>
              <div className="form-group">
                <label htmlFor="email" className="form-label">Correo electrónico <span className="font-normal text-neutral-500">(opcional)</span></label>
                <input id="email" type="email" autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input" />
              </div>

              <dl className="space-y-1.5 rounded-lg bg-neutral-50 p-4 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-neutral-500">Fecha</dt><dd className="text-right">{fechaLarga(event.startDate)}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-neutral-500">Hora</dt><dd>{hora(event.startDate)} – {hora(event.endDate)}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-neutral-500">Lugar</dt><dd className="text-right">{event.location}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-neutral-500">Precio</dt><dd className="font-semibold">{precioTexto(precio)}</dd></div>
              </dl>

              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setShowRegistrationModal(false)} className="btn-outline flex-1">Cancelar</button>
                <button type="submit" disabled={registrationLoading} className="btn-primary flex-1">
                  {registrationLoading ? "Enviando…" : "Confirmar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {registrationSuccess && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="titulo-exito">
          <div className="modal-content p-6 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <CheckCircle2 size={24} aria-hidden="true" />
            </div>
            <h2 id="titulo-exito" className="t-h2 !text-xl mb-2">Inscripción registrada</h2>
            <p className="t-small mb-6">Te enviamos un correo de confirmación con los detalles del evento y tu código de registro.</p>
            <button onClick={() => setRegistrationSuccess(false)} className="btn-primary btn-block">Entendido</button>
          </div>
        </div>
      )}
    </>
  )
}
