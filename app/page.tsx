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
        {/* Portada: funciona sin foto; si /media/hero HD.jpg existe, se suma como fondo */}
        <section className="relative overflow-hidden bg-secondary-500 text-white">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <ImagenOpcional
            src={getPublicUrl('elitecc-web//hero%20HD.jpg')}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity"
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-primary-500" />

          <div className="container-modern relative grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-5 lg:gap-14 lg:py-20">
            <div className="lg:col-span-3">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/70">Cali, Colombia</p>
              <h1 className="t-display">Centro Comercial Elite</h1>
              <p className="mt-4 max-w-lectura text-base leading-relaxed text-white/80 sm:text-lg">
                Tiendas, servicios y eventos en el centro de Cali.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/tiendas" className="btn btn-lg bg-white text-secondary-500 hover:bg-neutral-100">
                  Ver tiendas
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
                <Link href="/eventos" className="btn btn-lg border border-white/40 text-white hover:bg-white/10">
                  Ver eventos
                </Link>
              </div>
            </div>

            <nav className="lg:col-span-2" aria-label="Accesos rápidos">
              <ul className="divide-y divide-white/15 overflow-hidden rounded-xl border border-white/20 bg-white/5">
                {ACCESOS.map(({ href, texto, detalle, icono: Icono }) => (
                  <li key={texto}>
                    <Link href={href} className="group flex min-h-[64px] items-center gap-4 px-4 py-3 transition-colors hover:bg-white/10">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                        <Icono size={20} aria-hidden="true" />
                      </span>
                      <span className="flex-1">
                        <span className="block font-medium">{texto}</span>
                        <span className="block text-sm text-white/65">{detalle}</span>
                      </span>
                      <ArrowRight size={16} className="text-white/50 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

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

        <VideoSection
          videoSrc={getPublicUrl('elitecc-web//videos/present_paneles_solares%20(1).mp4')}
          posterSrc={getPublicUrl('elitecc-web//hero%20HD.jpg')}
          title="Conoce Elite"
        />

        <div id="visitanos" className="scroll-mt-20">
          <MapSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
