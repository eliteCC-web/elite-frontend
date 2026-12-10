import type { Metadata } from 'next';
import { apiPublica, resumen } from '@/lib/seo';

type Evento = { name: string; description?: string | null; imageUrl?: string | null; images?: string[] };

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = await apiPublica<Evento>(`/events/slug/${encodeURIComponent(slug)}`);
  const canonical = `/eventos/${slug}`;
  if (!e?.name) return { title: 'Evento | Centro Comercial Elite Cali', alternates: { canonical } };
  const imagen = e.images?.[0] || e.imageUrl;
  return {
    title: /elite/i.test(e.name) ? e.name : `${e.name} | Centro Comercial Elite Cali`,
    description: resumen(e.description),
    alternates: { canonical },
    ...(imagen ? { openGraph: { title: e.name, images: [imagen] } } : {}),
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
