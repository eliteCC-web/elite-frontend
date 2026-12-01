import { getCloudflareContext } from '@opennextjs/cloudflare';
import type { R2Bucket } from '@cloudflare/workers-types';

/** Bucket R2 con las imágenes y los videos del sitio (binding MEDIA de wrangler.jsonc). */
export function bucketMedios(): R2Bucket {
  const { env } = getCloudflareContext();
  return (env as unknown as { MEDIA: R2Bucket }).MEDIA;
}

const API = (process.env.NEXT_PUBLIC_API_URL || 'https://elite-web-api-production.up.railway.app/api').replace(/\/$/, '');

/** Usuario de la sesión (según el backend), o null si no hay sesión válida. */
export async function usuarioDeLaSesion(request: Request): Promise<{ id: number; roles?: { name: string }[] } | null> {
  const autorizacion = request.headers.get('authorization');
  if (!autorizacion) return null;
  try {
    const r = await fetch(`${API}/users/profile`, { headers: { Authorization: autorizacion } });
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}
