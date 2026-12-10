import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Términos y condiciones | Centro Comercial Elite',
  description: 'Términos y condiciones de uso del sitio del Centro Comercial Elite.',
  alternates: { canonical: '/terminos' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
