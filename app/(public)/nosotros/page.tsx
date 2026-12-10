import { HeartHandshake, Store, Users, type LucideIcon } from 'lucide-react';
import EncabezadoPagina from '@/components/ui/EncabezadoPagina';
import ImagenOpcional from '@/components/ui/ImagenOpcional';

export const metadata = {
  title: 'Nosotros | Centro Comercial Elite Cali',
  description: 'Conoce el Centro Comercial Elite: un edificio moderno con paneles solares en pleno centro de Cali, Calle 14 con Carrera 7.',
  alternates: { canonical: '/nosotros' },
};

const VALORES: { titulo: string; texto: string; icono: LucideIcon }[] = [
  { titulo: 'Atención cercana', texto: 'Un servicio personalizado para cada visitante.', icono: HeartHandshake },
  { titulo: 'Variedad', texto: 'Tiendas y servicios para distintas necesidades.', icono: Store },
  { titulo: 'Equipo colaborador', texto: 'Personas comprometidas con la experiencia de quienes nos visitan.', icono: Users },
];

export default function NosotrosPage() {
  return (
    <>
      <EncabezadoPagina
        etiqueta="Nosotros"
        titulo="Centro Comercial Elite"
        descripcion="Un centro comercial en Cali con tiendas, servicios y eventos para clientes internos y externos."
      />

      <section className="section" aria-labelledby="mision">
        <div className="container-modern grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 id="mision" className="t-h2 mb-3">Nuestra misión</h2>
            <p className="max-w-lectura leading-relaxed text-neutral-700">
              Ser el centro comercial preferido por nuestra comunidad, ofreciendo una experiencia que combine variedad,
              calidad y buen servicio en un ambiente acogedor y moderno.
            </p>
          </div>
          <ul className="space-y-5">
            {VALORES.map(({ titulo, texto, icono: Icono }) => (
              <li key={titulo} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary-50 text-secondary-500">
                  <Icono size={24} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="t-h3">{titulo}</h3>
                  <p className="t-small mt-0.5">{texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section border-t border-neutral-200 bg-neutral-50" aria-labelledby="administracion">
        <div className="container-modern">
          <h2 id="administracion" className="t-h2 mb-6">Administración</h2>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="relative flex h-40 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary-500 text-3xl font-semibold text-white sm:h-48 sm:w-40">
              <span aria-hidden="true">ÁA</span>
              <ImagenOpcional
                src="/media/gerencia.jpg"
                alt="Ángela Agudelo, administradora general"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div>
              <h3 className="t-h3 !text-xl">Ángela Agudelo</h3>
              <p className="mt-1 text-neutral-600">Administradora general</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
