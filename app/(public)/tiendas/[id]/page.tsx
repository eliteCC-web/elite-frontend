"use client"

import { useParams } from "next/navigation"
import DetalleLocal from "@/components/DetalleLocal"

export default function DetalleTiendaPage() {
  const params = useParams()
  return <DetalleLocal id={String(params.id)} tipo="tiendas" />
}
