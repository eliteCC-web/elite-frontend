import { getPublicUrl, cn } from '@/lib/utils';

/**
 * Fotos reales del centro comercial y de sus actividades.
 * Celular: 2 columnas. Escritorio: mosaico de 4 columnas por 2 filas, sin huecos.
 * Fotos nuevas en WebP, redimensionadas al tamaño de su celda (~700-900 px de ancho). `foco` ajusta el recorte.
 */
const FOTOS: { src: string; alt: string; clase: string; foco?: string }[] = [
  // Temporada de Navidad 2026 (pedido de la administración). Antes: 'marca/plazoleta-2.jpg' (sillas verdes de la plazoleta).
  { src: 'marca/aguinaldo-navideno.webp', alt: 'Aguinaldo Navideño Elite: premios de electrodomésticos y televisores', clase: 'row-span-2 lg:col-start-1 lg:row-start-1', foco: 'object-top' },
  { src: 'marca/familia-taller.webp', alt: 'Niños en un taller de cocina en Elite', clase: 'lg:col-start-2 lg:row-start-2', foco: 'object-[center_45%]' },
  { src: 'marca/familia-moto.webp', alt: 'Visitante en moto durante una actividad de Elite', clase: 'lg:col-start-3 lg:row-start-2', foco: 'object-[center_55%]' },
  { src: 'marca/navidad.jpg', alt: 'Pasillo de tiendas con decoración de Navidad', clase: 'col-span-2 lg:col-start-2 lg:row-start-1' },
  { src: 'marca/familia-evento.webp', alt: 'Niños y familias en un evento de Elite bajo la decoración de sombrillas', clase: 'row-span-2 lg:col-start-4 lg:row-start-1' },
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
                className={cn('h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03] motion-reduce:transition-none', f.foco)}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
