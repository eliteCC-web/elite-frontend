import Link from "next/link"
import { CalendarDays, Clock, MapPin, Users, ArrowUpRight } from "lucide-react"
import type { Event } from "@/services/event.service"
import ImagenOpcional from "@/components/ui/ImagenOpcional"

interface EventCardProps {
  event: Event
  isFeatured?: boolean
}

const fecha = (iso: string) =>
  new Date(iso).toLocaleDateString("es-CO", { day: "numeric", month: "short", year: "numeric" })
const hora = (iso: string) =>
  new Date(iso).toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" })

export default function EventCard({ event, isFeatured = false }: EventCardProps) {
  const precio = Number(event.price) || 0
  const proximo = new Date(event.startDate) > new Date()
  const d = new Date(event.startDate)

  return (
    <article className="card group relative flex h-full flex-col">
      <div className="relative flex aspect-[3/2] items-center justify-center overflow-hidden bg-secondary-500">
        {/* Sin foto: la fecha ocupa el lugar de la imagen */}
        <div className="text-center text-white" aria-hidden="true">
          <p className="text-4xl font-semibold leading-none">{d.getDate()}</p>
          <p className="mt-1 text-sm uppercase tracking-widest text-white/75">
            {d.toLocaleDateString("es-CO", { month: "short" }).replace(".", "")}
          </p>
        </div>
        <ImagenOpcional
          src={event.imageUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {/* El precio solo importa si el evento no ha terminado */}
        {new Date(event.endDate) >= new Date() && (
          <span className="absolute left-3 top-3 rounded-md bg-white px-2 py-1 text-xs font-semibold text-neutral-800 shadow-soft">
            {precio === 0 ? "Entrada gratis" : new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(precio)}
          </span>
        )}
        {isFeatured && (
          <span className="absolute right-3 top-3 rounded-md bg-primary-500 px-2 py-1 text-xs font-semibold text-white">
            Destacado
          </span>
        )}
      </div>

      <div className="card-body flex flex-1 flex-col">
        <h3 className="t-h3 line-clamp-2 text-neutral-900">
          <Link href={`/eventos/${event.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {event.name}
          </Link>
        </h3>
        <p className="t-small mt-1.5 line-clamp-2">{event.description}</p>

        <ul className="mt-auto space-y-1.5 pt-4 text-sm text-neutral-600">
          <li className="flex items-center gap-2">
            <CalendarDays size={16} className="text-neutral-400" aria-hidden="true" />
            {fecha(event.startDate)}
          </li>
          <li className="flex items-center gap-2">
            <Clock size={16} className="text-neutral-400" aria-hidden="true" />
            {hora(event.startDate)} – {hora(event.endDate)}
          </li>
          <li className="flex items-center gap-2">
            <MapPin size={16} className="text-neutral-400" aria-hidden="true" />
            {event.location}
          </li>
          {event.capacity > 0 && (
            <li className="flex items-center gap-2">
              <Users size={16} className="text-neutral-400" aria-hidden="true" />
              {event.registeredCount} de {event.capacity} inscritos
            </li>
          )}
        </ul>
        <div className="mt-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-sm font-medium text-secondary-500 group-hover:underline">
            Ver detalles
            <ArrowUpRight size={16} aria-hidden="true" />
          </span>
          <span className={`badge ${proximo ? "badge-success" : "bg-neutral-100 text-neutral-600"}`}>
            {proximo ? "Próximo" : "Finalizado"}
          </span>
        </div>
      </div>
    </article>
  )
}
