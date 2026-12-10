/**
 * Datos para buscadores (Google): dirección del sitio, ficha del negocio y lecturas del API
 * que hacen el mapa del sitio y los títulos de cada tienda o evento en el servidor.
 */
export const SITIO = (process.env.NEXT_PUBLIC_BASE_URL || 'https://elitecentrocomercial.com.co').replace(/\/$/, '');
const API = (process.env.NEXT_PUBLIC_API_URL || 'https://elite-web-api-production.up.railway.app/api').replace(/\/$/, '');

export const NOMBRE = 'Centro Comercial Elite';
export const DESCRIPCION =
  'Centro Comercial Elite en el centro de Cali (Calle 14 con Carrera 7): tiendas de moda, tecnología, comida, servicios y eventos.';
/** Imagen para compartir en redes y buscadores (foto del edificio). */
export const IMAGEN = '/media/hero%20HD.jpg';

/** Ficha del negocio (schema.org). Debe coincidir con la ficha de Google Maps. */
export const NEGOCIO = {
  '@context': 'https://schema.org',
  '@type': 'ShoppingCenter',
  '@id': `${SITIO}/#centro-comercial`,
  name: NOMBRE,
  alternateName: ['Elite Centro Comercial', 'C.C. Elite Cali'],
  description: DESCRIPCION,
  url: SITIO,
  image: `${SITIO}${IMAGEN}`,
  logo: `${SITIO}/favicon.ico`,
  telephone: '+57 322 5283206',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Calle 14 con Carrera 7',
    addressLocality: 'Santiago de Cali',
    addressRegion: 'Valle del Cauca',
    addressCountry: 'CO',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 3.4508, longitude: -76.5306 },
  hasMap: 'https://maps.app.goo.gl/GyCbMBSnxi3MG5GH8',
  sameAs: ['https://www.facebook.com/CentroComercialElite', 'https://www.instagram.com/elitecentrocomercial/', 'https://www.tiktok.com/@elitecali'],
};

/** Lectura pública del API para buscadores: si falla, null (la página igual se muestra). */
export async function apiPublica<T>(ruta: string): Promise<T | null> {
  try {
    const r = await fetch(`${API}${ruta}`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    return r.ok ? ((await r.json()) as T) : null;
  } catch {
    return null;
  }
}

/** Texto corto para la descripción: sin saltos y con tope de largo. */
export const resumen = (t: string | null | undefined, max = 160) => {
  const s = (t ?? '').replace(/\s+/g, ' ').trim();
  return s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s;
};
