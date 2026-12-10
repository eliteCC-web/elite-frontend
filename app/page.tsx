import type { Metadata } from 'next';
import Portada from '@/components/Portada';
import { DESCRIPCION, NEGOCIO } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Centro Comercial Elite Cali | Tiendas en el centro, Calle 14 con Carrera 7',
  description: DESCRIPCION,
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      {/* Ficha del negocio para Google (nombre, dirección, ubicación, teléfono y redes). */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(NEGOCIO) }} />
      <Portada />
    </>
  );
}
