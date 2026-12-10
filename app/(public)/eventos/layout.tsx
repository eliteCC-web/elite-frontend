import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Eventos | Centro Comercial Elite Cali',
  description: 'Agenda de eventos, novenas y actividades del Centro Comercial Elite, en el centro de Cali.',
  alternates: { canonical: '/eventos' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
