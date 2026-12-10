import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tiendas | Centro Comercial Elite Cali',
  description: 'Directorio de tiendas del Centro Comercial Elite, en el centro de Cali (Calle 14 con Carrera 7): moda, tecnología, comida y más.',
  alternates: { canonical: '/tiendas' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
