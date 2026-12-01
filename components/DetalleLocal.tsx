"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Phone, MapPin, Clock, Layers, Share2, Store as StoreIcon, ConciergeBell, Check } from "lucide-react"
import StoreService from "@/services/store.service"
import type { Store } from "@/services/store.service"
import ImagenOpcional from "@/components/ui/ImagenOpcional"
import EmptyState from "@/components/ui/EmptyState"
import { EstadoError } from "@/components/ui/estados"
import { cn, numeroLocal } from "@/lib/utils"

const ORDEN = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
const NOMBRES: Record<string, string> = {
  monday: "Lunes", tuesday: "Martes", wednesday: "Miércoles", thursday: "Jueves",
  friday: "Viernes", saturday: "Sábado", sunday: "Domingo",
  lunes: "Lunes", martes: "Martes", "miércoles": "Miércoles", miercoles: "Miércoles",
  jueves: "Jueves", viernes: "Viernes", "sábado": "Sábado", sabado: "Sábado", domingo: "Domingo",
}
const ORDEN_ES = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]

function imagenes(store: Store): string[] {
  let lista: unknown = store.images
  if (typeof lista === "string") {
    try { lista = JSON.parse(lista) } catch { lista = [lista] }
  }
  if (!Array.isArray(lista)) return []
  return lista.filter((x): x is string => typeof x === "string" && !!x).map((x) => x.replace(/^"|"$/g, ""))
}

function horarioOrdenado(store: Store) {
  if (!Array.isArray(store.schedule) || store.schedule.length === 0) return []
  const pos = (d: string) => {
    const k = d.toLowerCase()
    const i = ORDEN.indexOf(k)
    return i >= 0 ? i : ORDEN_ES.indexOf(k)
  }
  return [...store.schedule].sort((a, b) => pos(a.day) - pos(b.day))
}

export default function DetalleLocal({ id, tipo }: { id: string; tipo: "tiendas" | "servicios" }) {
  const [store, setStore] = useState<Store | null>(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [noExiste, setNoExiste] = useState(false)
  const [foto, setFoto] = useState(0)
  const [copiado, setCopiado] = useState(false)

  const singular = tipo === "tiendas" ? "tienda" : "servicio"
  const Icono = tipo === "tiendas" ? StoreIcon : ConciergeBell

  const cargar = useCallback(async () => {
    try {
      setCargando(true)
      setError(null)
      setNoExiste(false)
      const n = parseInt(id, 10)
      if (Number.isNaN(n)) {
        setNoExiste(true)
        return
      }
      setStore(await StoreService.getStoreById(n))
    } catch (err: any) {
      console.error("Error al cargar el local:", err)
      if (err?.response?.status === 404) setNoExiste(true)
      else setError("Revisa tu conexión e inténtalo de nuevo.")
    } finally {
      setCargando(false)
    }
  }, [id])

  useEffect(() => {
    cargar()
  }, [cargar])

  const compartir = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: store?.name, url })
      } else {
        await navigator.clipboard.writeText(url)
        setCopiado(true)
        setTimeout(() => setCopiado(false), 2000)
      }
    } catch {
      /* el usuario canceló */
    }
  }

  const volver = (
    <Link href={`/${tipo}`} className="mb-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900">
      <ArrowLeft size={16} aria-hidden="true" />
      Volver a {tipo === "tiendas" ? "tiendas" : "servicios"}
    </Link>
  )

  if (cargando) {
    return (
      <div className="container-modern py-10" aria-busy="true">
        <div className="loading-skeleton mb-6 h-5 w-32" />
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="loading-skeleton aspect-[4/3] lg:col-span-3" />
          <div className="space-y-4 lg:col-span-2">
            <div className="loading-skeleton h-8 w-3/4" />
            <div className="loading-skeleton h-4 w-full" />
            <div className="loading-skeleton h-4 w-2/3" />
          </div>
        </div>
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

  if (noExiste || !store) {
    return (
      <div className="container-modern py-12">
        {volver}
        <EmptyState
          icon={Icono}
          title={`No encontramos esta ${singular}`}
          description="Puede que el enlace esté desactualizado o que ya no esté publicada."
          action={<Link href={`/${tipo}`} className="btn-primary">Ver {tipo === "tiendas" ? "todas las tiendas" : "todos los servicios"}</Link>}
        />
      </div>
    )
  }

  const fotos = imagenes(store)
  const horario = horarioOrdenado(store)

  return (
    <div className="container-modern py-6 sm:py-10">
      {volver}

      <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
        {/* Imágenes */}
        <div className="lg:col-span-3">
          <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
            <Icono size={48} className="text-neutral-300" aria-hidden="true" />
            <ImagenOpcional src={fotos[foto]} alt={store.name} className="absolute inset-0 h-full w-full object-cover" />
          </div>
          {fotos.length > 1 && (
            <ul className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {fotos.map((f, i) => (
                <li key={f + i}>
                  <button
                    onClick={() => setFoto(i)}
                    aria-label={`Ver imagen ${i + 1}`}
                    aria-current={i === foto}
                    className={cn(
                      "h-16 w-20 overflow-hidden rounded-lg border-2 bg-neutral-100",
                      i === foto ? "border-secondary-500" : "border-transparent hover:border-neutral-300"
                    )}
                  >
                    <ImagenOpcional src={f} alt="" className="h-full w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Información */}
        <div className="lg:col-span-2">
          {numeroLocal(store.storeNumber) && <p className="t-eyebrow mb-2">Local {numeroLocal(store.storeNumber)}</p>}
          <h1 className="t-h1">{store.name}</h1>
          {store.description && <p className="t-lead mt-3">{store.description}</p>}

          <dl className="mt-6 space-y-4 border-t border-neutral-200 pt-6 text-sm">
            {store.floor && (
              <div className="flex gap-3">
                <Layers size={20} className="mt-0.5 text-neutral-400" aria-hidden="true" />
                <div><dt className="font-medium text-neutral-900">Piso</dt><dd className="text-neutral-600">{store.floor}</dd></div>
              </div>
            )}
            <div className="flex gap-3">
              <MapPin size={20} className="mt-0.5 text-neutral-400" aria-hidden="true" />
              <div><dt className="font-medium text-neutral-900">Ubicación</dt><dd className="text-neutral-600">{numeroLocal(store.storeNumber) ? `Local ${numeroLocal(store.storeNumber)}, ` : ""}Centro Comercial Elite</dd></div>
            </div>
            {store.phone && (
              <div className="flex gap-3">
                <Phone size={20} className="mt-0.5 text-neutral-400" aria-hidden="true" />
                <div><dt className="font-medium text-neutral-900">Teléfono</dt><dd className="text-neutral-600">{store.phone}</dd></div>
              </div>
            )}
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            {store.phone && (
              <a href={`tel:${store.phone.replace(/\s/g, "")}`} className="btn-primary">
                <Phone size={20} aria-hidden="true" />
                Llamar
              </a>
            )}
            <button onClick={compartir} className="btn-outline">
              {copiado ? <Check size={20} aria-hidden="true" /> : <Share2 size={20} aria-hidden="true" />}
              {copiado ? "Enlace copiado" : "Compartir"}
            </button>
          </div>

          {horario.length > 0 && (
            <section className="mt-8">
              <h2 className="t-h3 mb-3 flex items-center gap-2">
                <Clock size={20} className="text-neutral-400" aria-hidden="true" />
                Horario
              </h2>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-neutral-200 rounded-lg border border-neutral-200">
                  {horario.map((d) => (
                    <tr key={d.day}>
                      <th scope="row" className="px-3 py-2 text-left font-medium text-neutral-800">{NOMBRES[d.day.toLowerCase()] || d.day}</th>
                      <td className="px-3 py-2 text-right text-neutral-600">{d.isOpen ? `${d.openTime} – ${d.closeTime}` : "Cerrado"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
