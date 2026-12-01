import type { R2ObjectBody } from '@cloudflare/workers-types';
import { bucketMedios } from '@/lib/media-servidor';

// Sirve los archivos del bucket de medios, con soporte de rangos para que los videos se puedan adelantar.
async function servir(request: Request, ctx: { params: Promise<{ ruta: string[] }> }, conCuerpo: boolean) {
  const { ruta } = await ctx.params;
  const clave = ruta.map((p) => decodeURIComponent(p)).join('/');
  const bucket = bucketMedios();

  const objeto = conCuerpo ? await bucket.get(clave, { range: request.headers as any, onlyIf: request.headers as any }) : await bucket.head(clave);
  if (!objeto) return new Response('No encontrado', { status: 404 });

  const cabeceras = new Headers();
  objeto.writeHttpMetadata(cabeceras as any);
  cabeceras.set('etag', objeto.httpEtag);
  cabeceras.set('accept-ranges', 'bytes');
  if (!cabeceras.has('cache-control')) cabeceras.set('cache-control', 'public, max-age=86400');
  cabeceras.set('x-content-type-options', 'nosniff');

  if (!conCuerpo) {
    cabeceras.set('content-length', String(objeto.size));
    return new Response(null, { headers: cabeceras });
  }
  const conDatos = objeto as R2ObjectBody;
  if (!('body' in conDatos) || !conDatos.body) return new Response(null, { status: 304, headers: cabeceras });

  const rango = conDatos.range as { offset?: number; length?: number } | undefined;
  if (request.headers.has('range') && rango && rango.offset !== undefined) {
    const largo = rango.length ?? objeto.size - rango.offset;
    cabeceras.set('content-range', `bytes ${rango.offset}-${rango.offset + largo - 1}/${objeto.size}`);
    cabeceras.set('content-length', String(largo));
    return new Response(conDatos.body as any, { status: 206, headers: cabeceras });
  }
  cabeceras.set('content-length', String(objeto.size));
  return new Response(conDatos.body as any, { headers: cabeceras });
}

export const GET = (request: Request, ctx: { params: Promise<{ ruta: string[] }> }) => servir(request, ctx, true);
export const HEAD = (request: Request, ctx: { params: Promise<{ ruta: string[] }> }) => servir(request, ctx, false);
