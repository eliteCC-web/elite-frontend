'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getPublicUrl, cn } from '@/lib/utils';

/** Piezas publicitarias del centro comercial (diseños propios de Elite). */
const BANNERS = [
  { src: 'marca/banner-marcas.jpg', alt: 'Nuestras marcas: compra en las tiendas de Elite' },
  { src: 'marca/banner-parking.jpg', alt: 'Parking robotizado en Elite' },
];
const POSTERS = [
  { src: 'marca/promo-ofertas.jpg', alt: 'Promociones, ofertas y descuentos: visita nuestros locales comerciales' },
  { src: 'marca/promo-domingos.jpg', alt: 'Recuerda que también abrimos los domingos' },
];

function CarruselBanners() {
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (pausado || reducido) return;
    const t = setInterval(() => setActual((i) => (i + 1) % BANNERS.length), 6000);
    return () => clearInterval(t);
  }, [pausado]);

  const ir = (i: number) => setActual((i + BANNERS.length) % BANNERS.length);

  return (
    <div
      className="group relative overflow-hidden rounded-xl bg-neutral-100"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      aria-roledescription="carrusel"
      aria-label="Promociones destacadas"
    >
      <div className="relative aspect-[16/9]">
        {BANNERS.map((b, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={b.src}
            src={getPublicUrl(b.src)}
            alt={b.alt}
            loading={i === 0 ? 'eager' : 'lazy'}
            aria-hidden={i !== actual}
            className={cn(
              'absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none',
              i === actual ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}
      </div>
      <button
        onClick={() => ir(actual - 1)}
        aria-label="Promoción anterior"
        className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-800 shadow-soft transition hover:bg-white sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
      >
        <ChevronLeft size={20} aria-hidden="true" />
      </button>
      <button
        onClick={() => ir(actual + 1)}
        aria-label="Promoción siguiente"
        className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-800 shadow-soft transition hover:bg-white sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
      >
        <ChevronRight size={20} aria-hidden="true" />
      </button>
      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
        {BANNERS.map((b, i) => (
          <button
            key={b.src}
            onClick={() => ir(i)}
            aria-label={`Ver promoción ${i + 1}`}
            aria-current={i === actual}
            className="flex h-6 items-center px-1"
          >
            <span className={cn('block h-1.5 rounded-full transition-all', i === actual ? 'w-6 bg-white' : 'w-1.5 bg-white/60')} />
          </button>
        ))}
      </div>
    </div>
  );
}

/** Bloque publicitario de la portada: banners rotativos y piezas verticales. */
export function Promociones() {
  return (
    <section className="bg-white py-10 sm:py-12 lg:py-14" aria-labelledby="titulo-promociones">
      <div className="container-modern">
        <div className="mb-6">
          <p className="t-eyebrow mb-2">Ahora en Elite</p>
          <h2 id="titulo-promociones" className="t-h2">Promociones que no te puedes perder</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-5">
          <CarruselBanners />
          <ul className="grid grid-cols-2 gap-4 lg:gap-5">
            {POSTERS.map((p) => (
              <li key={p.src} className="overflow-hidden rounded-xl bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getPublicUrl(p.src)}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[9/16] h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02] motion-reduce:transition-none"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
