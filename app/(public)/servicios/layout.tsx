import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Servicios | Centro Comercial Elite Cali',
  description: 'Bancos, corresponsales y servicios que encuentras en el Centro Comercial Elite, en el centro de Cali.',
  alternates: { canonical: '/servicios' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
