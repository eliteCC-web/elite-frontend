'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, Store, ConciergeBell, CalendarDays, MapPin } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { getPublicUrl } from '@/lib/utils';
import StoreService, { type Store as StoreType } from '@/services/store.service';
import EventService, { type Event as EventType } from '@/services/event.service';
import StoreCard from '@/components/StoreCard';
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

export default function HomePage() {
  const [tiendas, setTiendas] = useState<StoreType[]>([]);
  const [eventos, setEventos] = useState<EventType[]>([]);

  // En la portada, una sección sin contenido no se muestra: ni encabezado ni mensaje.
  useEffect(() => {
    let activo = true;
    (async () => {
      const [t, e] = await Promise.allSettled([StoreService.getStores(1, 3), EventService.getAllEvents(1, 12)]);
      if (!activo) return;
      if (t.status === 'fulfilled') setTiendas(t.value.data);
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
        {/* Portada: la foto real del edificio a todo color, con un degradado neutro solo donde va el texto.
            Sin foto, queda un fondo oscuro neutro y el texto sigue legible. */}
        <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-neutral-900 text-white sm:min-h-[70vh] lg:min-h-[72vh]">
          <ImagenOpcional
            src={getPublicUrl('elitecc-web//hero%20HD.jpg')}
            alt="Edificio del Centro Comercial Elite visto desde el aire, en el centro de Cali"
            eager
            className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_40%]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-black/50 via-transparent to-transparent lg:block" />

          <div className="container-modern w-full pb-10 pt-24 sm:pb-14 lg:pb-20">
            <p className="mb-3 flex items-center gap-2 text-sm font-medium text-white/85">
              <MapPin size={16} aria-hidden="true" />
              Calle 14 con Carrera 7, Cali
            </p>
            <h1 className="t-display max-w-[14ch] text-balance [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]">Centro Comercial Elite</h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
              Lo mejor para comprar, comer y pasar el día, en el corazón de Cali.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/tiendas" className="btn btn-lg btn-primary">
                Ver tiendas
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <Link
                href="#visitanos"
                className="inline-flex min-h-[44px] items-center gap-2 font-medium text-white underline-offset-4 hover:underline"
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

        {tiendas.length > 0 && (
          <section className={`section ${eventos.length > 0 ? 'border-t border-neutral-200 bg-neutral-50' : ''}`} aria-labelledby="titulo-tiendas">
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
              <div className="grid-cards">
                {tiendas.map((s) => (
                  <StoreCard key={s.id} store={s} />
                ))}
              </div>
            </div>
          </section>
        )}

        <div className={eventos.length > 0 || tiendas.length > 0 ? 'border-t border-neutral-200' : ''}>
          <FeaturesCarousel />
        </div>

        <GaleriaElite />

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
