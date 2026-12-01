import { getPublicUrl, cn } from '@/lib/utils';

/**
 * Fotos reales del centro comercial y de sus actividades.
 * Celular: 2 columnas. Escritorio: mosaico de 4 columnas por 2 filas, sin huecos.
 */
const FOTOS = [
  { src: 'marca/plazoleta-2.jpg', alt: 'Plazoleta de comidas con la mascota de Elite', clase: 'row-span-2 lg:col-start-1 lg:row-start-1' },
  { src: 'marca/evento-ninos.jpg', alt: 'Actividad para niños en el centro comercial', clase: 'lg:col-start-2 lg:row-start-2' },
  { src: 'marca/dia-nino-1.jpg', alt: 'Niños pintando con colores en una actividad de Elite', clase: 'lg:col-start-3 lg:row-start-2' },
  { src: 'marca/navidad.jpg', alt: 'Pasillo de tiendas con decoración de Navidad', clase: 'col-span-2 lg:col-start-2 lg:row-start-1' },
  { src: 'marca/mascota-ninos.jpg', alt: 'La mascota de Elite con niños', clase: 'row-span-2 lg:col-start-4 lg:row-start-1' },
  { src: 'marca/plazoleta-1.jpg', alt: 'Plazoleta de comidas de Elite', clase: 'row-span-2 lg:hidden' },
];

export function GaleriaElite() {
  return (
    <section className="py-10 sm:py-12 lg:py-14" aria-labelledby="titulo-galeria">
      <div className="container-modern">
        <div className="mb-6">
          <p className="t-eyebrow mb-2">Vive Elite</p>
          <h2 id="titulo-galeria" className="t-h2">Planes para toda la familia</h2>
        </div>
        <ul className="grid auto-rows-[9rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[12rem] lg:auto-rows-[14rem] lg:grid-cols-4 lg:gap-4">
          {FOTOS.map((f) => (
            <li key={f.src} className={cn('overflow-hidden rounded-xl bg-neutral-100', f.clase)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getPublicUrl(f.src)}
                alt={f.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03] motion-reduce:transition-none"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
