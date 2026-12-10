import type { Metadata } from 'next';
import { apiPublica, resumen } from '@/lib/seo';

type Local = { name: string; description?: string | null; category?: string | null; images?: string[] };

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const t = await apiPublica<Local>(`/stores/${encodeURIComponent(id)}`);
  const canonical = `/servicios/${id}`;
  if (!t?.name) return { title: 'Servicio | Centro Comercial Elite Cali', alternates: { canonical } };
  return {
    title: `${t.name} | Centro Comercial Elite Cali`,
    description: resumen(t.description || `${t.name}${t.category ? `, ${t.category.toLowerCase()}` : ''} en el Centro Comercial Elite, en el centro de Cali.`),
    alternates: { canonical },
    ...(t.images?.[0] ? { openGraph: { title: t.name, images: [t.images[0]] } } : {}),
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
