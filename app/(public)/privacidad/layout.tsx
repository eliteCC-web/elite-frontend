import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de privacidad | Centro Comercial Elite',
  description: 'Cómo trata el Centro Comercial Elite los datos personales de quienes usan este sitio.',
  alternates: { canonical: '/privacidad' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
