import { NextResponse } from 'next/server';
import { bucketMedios, usuarioDeLaSesion } from '@/lib/media-servidor';

const MB = 1024 * 1024;
const CARPETAS = ['store-images', 'store-videos', 'event-images'];
const IMAGENES: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };
const VIDEOS: Record<string, string> = { 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov' };

const error = (mensaje: string, status: number) => NextResponse.json({ error: mensaje }, { status });

/**
 * Sube un archivo al bucket de medios. El cuerpo de la petición es el archivo.
 * - Con sesión: imágenes hasta 10 MB y videos hasta 100 MB.
 * - Sin sesión (formulario de registro de tiendas): solo imágenes, hasta 5 MB.
 */
export async function POST(request: Request) {
  const url = new URL(request.url);
  const carpeta = url.searchParams.get('carpeta') || '';
  if (!CARPETAS.includes(carpeta)) return error('Carpeta no permitida.', 400);

  const tipo = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  const esImagen = tipo in IMAGENES;
  const esVideo = tipo in VIDEOS;
  if (!esImagen && !esVideo) return error('Tipo de archivo no permitido. Usa JPG, PNG, WEBP, GIF, MP4, WEBM o MOV.', 415);

  const usuario = await usuarioDeLaSesion(request);
  if (esVideo && !usuario) return error('Inicia sesión para subir videos.', 401);

  const limite = esVideo ? 100 * MB : usuario ? 10 * MB : 5 * MB;
  const tamano = Number(request.headers.get('content-length') || 0);
  if (!tamano) return error('Falta el tamaño del archivo.', 411);
  if (tamano > limite) return error(`El archivo supera el máximo de ${limite / MB} MB.`, 413);
  if (!request.body) return error('Archivo vacío.', 400);

  const extension = esImagen ? IMAGENES[tipo] : VIDEOS[tipo];
  const clave = `${carpeta}/${Date.now()}-${crypto.randomUUID().slice(0, 12)}.${extension}`;
  // R2 exige un flujo de longitud conocida: se canaliza el cuerpo sin cargarlo entero en memoria.
  const { readable, writable } = new (globalThis as any).FixedLengthStream(tamano);
  const copia = request.body.pipeTo(writable);
  await Promise.all([copia, bucketMedios().put(clave, readable, {
    httpMetadata: { contentType: tipo, cacheControl: 'public, max-age=31536000, immutable' },
    customMetadata: { usuario: usuario ? String(usuario.id) : 'anonimo' },
  })]);

  const base = (process.env.NEXT_PUBLIC_BASE_URL || url.origin).replace(/\/$/, '');
  return NextResponse.json({ url: `${base}/media/${clave}`, path: clave }, { status: 201 });
}

/** Elimina un archivo subido. Solo el administrador o quien lo subió. */
export async function DELETE(request: Request) {
  const usuario = await usuarioDeLaSesion(request);
  if (!usuario) return error('Inicia sesión.', 401);
  const clave = new URL(request.url).searchParams.get('path') || '';
  if (!CARPETAS.some((c) => clave.startsWith(`${c}/`))) return error('Ruta no permitida.', 400);

  const bucket = bucketMedios();
  const objeto = await bucket.head(clave);
  if (!objeto) return NextResponse.json({ ok: true });
  const esAdmin = (usuario.roles ?? []).some((r) => r.name === 'ADMIN');
  if (!esAdmin && objeto.customMetadata?.usuario !== String(usuario.id)) return error('No puedes eliminar este archivo.', 403);
  await bucket.delete(clave);
  return NextResponse.json({ ok: true });
}
