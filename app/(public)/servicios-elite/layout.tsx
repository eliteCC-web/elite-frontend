import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Servicios Elite | Centro Comercial Elite Cali',
  description: 'Comodidades y servicios del Centro Comercial Elite para quienes nos visitan en el centro de Cali.',
  alternates: { canonical: '/servicios-elite' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
