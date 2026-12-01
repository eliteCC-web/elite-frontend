'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, Store, ConciergeBell, CalendarDays, MapPin } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { getPublicUrl } from '@/lib/utils';
import StoreService, { type Store as StoreType } from '@/services/store.service';
import EventService, { type Event as EventType } from '@/services/event.service';
import { CarruselTiendas, barajar } from '@/components/CarruselTiendas';
import EventCard from '@/components/EventCard';
import ImagenOpcional from '@/components/ui/ImagenOpcional';
import { FeaturesCarousel } from '@/components/FeaturesCarousel';
import { VideoSection } from '@/components/VideoSection';
import { Promociones } from '@/components/Promociones';
import { GaleriaElite } from '@/components/GaleriaElite';
import { BandaLocales } from '@/components/BandaLocales';
import { MapSection } from '@/components/MapSection';
import { RadioPlayer } from '@/components/RadioPlayer';

const ACCESOS = [
  { href: '/tiendas', texto: 'Tiendas', detalle: 'Directorio de locales', icono: Store },
  { href: '/servicios', texto: 'Servicios', detalle: 'Bancos, corresponsales y más', icono: ConciergeBell },
  { href: '/eventos', texto: 'Eventos', detalle: 'Agenda de actividades', icono: CalendarDays },
  { href: '#visitanos', texto: 'Cómo llegar', detalle: 'Dirección y mapa', icono: MapPin },
];

/** Portada de temporada (Navidad 2026). Para volver a la foto del edificio, cambiar estas rutas. */
const PORTADA = {
  src: 'marca/portada-navidad-2000.webp',
  movil: 'marca/portada-navidad-1000.webp',
  alt: 'Bienvenidos. Feliz Navidad y próspero año nuevo 2027. Centro Comercial Elite, 13 años.',
};

export default function HomePage() {
  const [tiendas, setTiendas] = useState<StoreType[]>([]);
  const [eventos, setEventos] = useState<EventType[]>([]);

  // En la portada, una sección sin contenido no se muestra: ni encabezado ni mensaje.
  useEffect(() => {
    let activo = true;
    (async () => {
      const [t, e] = await Promise.allSettled([StoreService.getStores(1, 50), EventService.getAllEvents(1, 12)]);
      if (!activo) return;
      if (t.status === 'fulfilled') setTiendas(barajar(t.value.data));
      if (e.status === 'fulfilled') {
        const ahora = new Date();
        const proximos = e.value.data
          .filter((ev) => new Date(ev.endDate) >= ahora)
          .sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || +new Date(a.startDate) - +new Date(b.startDate));
        setEventos(proximos.slice(0, 3));
      }
    })();
    return () => {
      activo = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <RadioPlayer />

      <main id="contenido">
        {/* Portada de temporada: el banner del diseñador trae el texto en la imagen, así que se muestra completo
            (sin recortes ni texto encima). El nombre y los botones van en la franja de abajo. */}
        <section className="bg-white">
          <ImagenOpcional
            src={getPublicUrl(PORTADA.src)}
            srcSet={`${getPublicUrl(PORTADA.src)} 2000w, ${getPublicUrl(PORTADA.movil)} 1000w`}
            sizes="100vw"
            width={2000}
            height={522}
            alt={PORTADA.alt}
            eager
            className="block aspect-[2000/522] h-auto w-full bg-[#c4000d] object-cover"
            fallback={<div aria-hidden="true" className="aspect-[2000/522] w-full bg-[#c4000d]" />}
          />
          <div className="container-modern flex flex-col gap-5 py-7 sm:py-9 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-medium text-neutral-500">
                <MapPin size={16} aria-hidden="true" />
                Calle 14 con Carrera 7, Cali
              </p>
              <h1 className="t-display max-w-[16ch] text-balance text-neutral-900">Centro Comercial Elite</h1>
              <p className="mt-3 max-w-md text-base leading-relaxed text-neutral-600 sm:text-lg">
                Lo mejor para comprar, comer y pasar el día, en el corazón de Cali.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/tiendas" className="btn btn-lg btn-primary">
                Ver tiendas
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <Link
                href="#visitanos"
                className="inline-flex min-h-[44px] items-center gap-2 font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Cómo llegar
              </Link>
            </div>
          </div>
        </section>

        {/* Accesos rápidos: fuera de la foto, para que la portada respire y sean fáciles de tocar */}
        <nav aria-label="Accesos rápidos" className="border-b border-neutral-200 bg-white">
          <ul className="container-modern grid grid-cols-2 lg:grid-cols-4">
            {ACCESOS.map(({ href, texto, detalle, icono: Icono }, i) => (
              <li
                key={texto}
                className={`${i % 2 === 1 ? 'border-l' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} border-neutral-200`}
              >
                <Link href={href} className="group flex min-h-[72px] items-center gap-3 px-3 py-4 transition-colors hover:bg-neutral-50 sm:px-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                    <Icono size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium text-neutral-900">{texto}</span>
                    <span className="hidden text-sm text-neutral-500 sm:block">{detalle}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Promociones />

        {eventos.length > 0 && (
          <section className="section" aria-labelledby="titulo-eventos">
            <div className="container-modern">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="t-eyebrow mb-2">Agenda</p>
                  <h2 id="titulo-eventos" className="t-h2">Próximos eventos</h2>
                </div>
                <Link href="/eventos" className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-sm font-medium text-secondary-500 hover:underline">
                  Ver todos <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <div className="grid-cards">
                {eventos.map((e) => (
                  <EventCard key={e.id} event={e} isFeatured={e.isFeatured} />
                ))}
              </div>
            </div>
          </section>
        )}

        <GaleriaElite />

        {tiendas.length > 0 && (
          <section className="section border-t border-neutral-200 bg-neutral-50" aria-labelledby="titulo-tiendas">
            <div className="container-modern">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="t-eyebrow mb-2">Directorio</p>
                  <h2 id="titulo-tiendas" className="t-h2">Tiendas</h2>
                </div>
                <Link href="/tiendas" className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-sm font-medium text-secondary-500 hover:underline">
                  Ver todas <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <CarruselTiendas tiendas={tiendas} />
            </div>
          </section>
        )}

        <div className={eventos.length > 0 || tiendas.length > 0 ? 'border-t border-neutral-200' : ''}>
          <FeaturesCarousel />
        </div>

        <VideoSection
          videoSrc={getPublicUrl('elitecc-web//videos/present_paneles_solares%20(1).mp4')}
          posterSrc={getPublicUrl('elitecc-web//hero%20HD.jpg')}
          title="Conoce Elite"
          description="Un edificio moderno, con paneles solares y todo lo que buscas, en pleno centro de Cali."
        />

        <BandaLocales />

        <div id="visitanos" className="scroll-mt-20">
          <MapSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
