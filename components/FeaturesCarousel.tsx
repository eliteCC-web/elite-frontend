"use client";

import { PawPrint, Wifi, UtensilsCrossed, CarFront, Tag, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { getPublicUrl } from "@/lib/utils";

interface Comodidad {
  titulo: string;
  descripcion: string;
  icono: LucideIcon;
  /** Imagen de marca opcional: si aún no está subida, la tarjeta se ve completa sin ella. */
  imagen: string;
}

const COMODIDADES: Comodidad[] = [
  { titulo: "Pet friendly", descripcion: "Puedes venir con tu mascota.", icono: PawPrint, imagen: "elitecc-web//mascotad.png" },
  { titulo: "Zona coworking", descripcion: "WiFi gratuito y espacios para trabajar.", icono: Wifi, imagen: "elitecc-web//internet.png" },
  { titulo: "Restaurantes", descripcion: "Lugares para comer dentro del centro comercial.", icono: UtensilsCrossed, imagen: "elitecc-web//bannr.png" },
  { titulo: "Parqueadero robotizado", descripcion: "Parqueadero automatizado.", icono: CarFront, imagen: "marca/banner-parking.jpg" },
  { titulo: "Marcas propias", descripcion: "Productos de marcas propias de Elite.", icono: Tag, imagen: "marca/banner-marcas.jpg" },
];

/** Imagen de marca opcional: el bloque solo existe si el archivo carga (sin huecos ni iconos rotos). */
function Banner({ src }: { src: string }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const img = new window.Image();
    img.onload = () => setOk(true);
    img.src = src;
  }, [src]);
  if (!ok) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className="aspect-[16/9] w-full object-cover" />;
}

/** Comodidades del centro comercial. Mantiene el nombre del archivo por compatibilidad. */
export function FeaturesCarousel() {
  return (
    <section className="section bg-neutral-50" aria-labelledby="titulo-comodidades">
      <div className="container-modern">
        <div className="mb-8 max-w-lectura">
          <p className="t-eyebrow mb-2">Comodidades</p>
          <h2 id="titulo-comodidades" className="t-h2">Todo lo que necesitas, en un solo lugar</h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {COMODIDADES.map(({ titulo, descripcion, icono: Icono, imagen }, i) => (
            <li key={titulo} className={`card flex flex-col overflow-hidden hover:shadow-soft ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "sm:col-span-2 lg:col-span-3" : ""}`}>
              <Banner src={getPublicUrl(imagen)} />
              <div className="flex items-start gap-4 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary-50 text-secondary-500">
                  <Icono size={24} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="t-h3">{titulo}</h3>
                  <p className="t-small mt-1">{descripcion}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
