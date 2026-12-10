import type { MetadataRoute } from 'next';
import { SITIO } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/perfil', '/mi-tienda', '/mi-horario', '/auth', '/api/', '/unauthorized'] }],
    sitemap: `${SITIO}/sitemap.xml`,
    host: SITIO,
  };
}
