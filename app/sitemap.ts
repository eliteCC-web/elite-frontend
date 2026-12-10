import type { MetadataRoute } from 'next';
import { SITIO, apiPublica } from '@/lib/seo';

/** Mapa del sitio para buscadores: páginas públicas, tiendas, servicios y eventos. Se rehace cada hora. */
export const revalidate = 3600;

type Lista<T> = { data: T[] };
type Local = { id: number; isService?: boolean; updatedAt?: string };
type Evento = { slug?: string; updatedAt?: string; isActive?: boolean };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fijas: MetadataRoute.Sitemap = [
    { url: `${SITIO}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITIO}/tiendas`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITIO}/servicios`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITIO}/eventos`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITIO}/nosotros`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITIO}/servicios-elite`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITIO}/privacidad`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITIO}/terminos`, changeFrequency: 'yearly', priority: 0.2 },
  ];
  const [tiendas, servicios, eventos] = await Promise.all([
    apiPublica<Lista<Local>>('/stores?page=1&limit=200'),
    apiPublica<Lista<Local>>('/stores/servicios?page=1&limit=200'),
    apiPublica<Lista<Evento>>('/events?page=1&limit=200'),
  ]);
  const locales = [...(tiendas?.data ?? []), ...(servicios?.data ?? [])];
  const vistos = new Set<string>();
  const detalles: MetadataRoute.Sitemap = [];
  for (const l of locales) {
    const url = `${SITIO}/${l.isService ? 'servicios' : 'tiendas'}/${l.id}`;
    if (vistos.has(url)) continue;
    vistos.add(url);
    detalles.push({ url, lastModified: l.updatedAt, changeFrequency: 'monthly', priority: 0.6 });
  }
  for (const e of eventos?.data ?? []) {
    if (!e.slug || e.isActive === false) continue;
    detalles.push({ url: `${SITIO}/eventos/${encodeURIComponent(e.slug)}`, lastModified: e.updatedAt, changeFrequency: 'monthly', priority: 0.5 });
  }
  return [...fijas, ...detalles];
}
