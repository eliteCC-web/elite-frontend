import Link from "next/link"
import { Clock, Phone, Store as StoreIcon, ConciergeBell, ArrowUpRight } from "lucide-react"
import type { Store } from "@/services/store.service"
import ImagenOpcional from "@/components/ui/ImagenOpcional"
import { numeroLocal } from "@/lib/utils"

interface StoreCardProps {
  store: Store
  isFeatured?: boolean
}

const DIAS: Record<number, string[]> = {
  0: ["sunday", "domingo"],
  1: ["monday", "lunes"],
  2: ["tuesday", "martes"],
  3: ["wednesday", "miércoles", "miercoles"],
  4: ["thursday", "jueves"],
  5: ["friday", "viernes"],
  6: ["saturday", "sábado", "sabado"],
}

/** Horario de hoy según el calendario de la tienda; si no hay datos, no se muestra nada. */
function horarioDeHoy(store: Store): string | null {
  if (!Array.isArray(store.schedule)) return null
  const hoy = store.schedule.find((d) => DIAS[new Date().getDay()].includes(String(d.day).toLowerCase()))
  if (!hoy) return null
  return hoy.isOpen ? `Hoy ${hoy.openTime} – ${hoy.closeTime}` : "Cerrado hoy"
}

export default function StoreCard({ store, isFeatured = false }: StoreCardProps) {
  const imagen = store.images?.[0]?.replace(/^"|"$/g, "")
  const horario = horarioDeHoy(store)
  const Icono = store.isService ? ConciergeBell : StoreIcon
  const destino = store.isService ? `/servicios/${store.id}` : `/tiendas/${store.id}`

  return (
    <article className="card group relative flex h-full flex-col">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-neutral-100">
        <Icono size={32} className="text-neutral-300" aria-hidden="true" />
        <ImagenOpcional
          src={imagen}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {numeroLocal(store.storeNumber) && (
          <span className="absolute left-3 top-3 rounded-md bg-white px-2 py-1 text-xs font-semibold text-neutral-800 shadow-soft">
            Local {numeroLocal(store.storeNumber)}
          </span>
        )}
        {isFeatured && (
          <span className="absolute right-3 top-3 rounded-md bg-primary-500 px-2 py-1 text-xs font-semibold text-white">
            Destacada
          </span>
        )}
      </div>

      <div className="card-body flex flex-1 flex-col">
        <h3 className="t-h3 line-clamp-2 text-neutral-900">
          <Link href={destino} className="after:absolute after:inset-0 after:content-['']">
            {store.name}
          </Link>
        </h3>
        {store.description && <p className="t-small mt-1.5 line-clamp-2">{store.description}</p>}

        <ul className="mt-auto space-y-1.5 pt-4 text-sm text-neutral-600">
          {horario && (
            <li className="flex items-center gap-2">
              <Clock size={16} className="text-neutral-400" aria-hidden="true" />
              {horario}
            </li>
          )}
          {store.phone && (
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-neutral-400" aria-hidden="true" />
              {store.phone}
            </li>
          )}
        </ul>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-secondary-500 group-hover:underline">
          Ver detalles
          <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </div>
    </article>
  )
}
