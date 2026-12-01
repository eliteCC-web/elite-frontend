// Subida de imágenes y videos al almacenamiento del sitio (bucket R2, a través de /api/media).
// Conserva el nombre y la forma del servicio anterior para no tocar los formularios que lo usan.

export interface UploadImageResult {
  url: string;
  path: string;
  error?: string;
}

export interface UploadVideoResult {
  url: string;
  path: string;
  error?: string;
}

async function subir(file: File, carpeta: string): Promise<UploadImageResult> {
  try {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const respuesta = await fetch(`/api/media?carpeta=${encodeURIComponent(carpeta)}&nombre=${encodeURIComponent(file.name)}`, {
      method: 'POST',
      headers: {
        'Content-Type': file.type || 'application/octet-stream',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: file,
    });
    const datos = await respuesta.json().catch(() => ({}));
    if (!respuesta.ok) throw new Error(datos.error || 'No se pudo subir el archivo.');
    return { url: datos.url, path: datos.path };
  } catch (error: any) {
    console.error('Error al subir el archivo:', error);
    return { url: '', path: '', error: error.message };
  }
}

async function eliminar(path: string): Promise<{ success: boolean; error?: string }> {
  try {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const respuesta = await fetch(`/api/media?path=${encodeURIComponent(path)}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!respuesta.ok) throw new Error('No se pudo eliminar el archivo.');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

const SupabaseService = {
  uploadImage: (file: File, folder: string = 'store-images'): Promise<UploadImageResult> => subir(file, folder),
  uploadMultipleImages: (files: File[], folder: string = 'store-images') => Promise.all(files.map((f) => subir(f, folder))),
  uploadVideo: (file: File, folder: string = 'store-videos'): Promise<UploadVideoResult> => subir(file, folder),
  uploadMultipleVideos: (files: File[], folder: string = 'store-videos') => Promise.all(files.map((f) => subir(f, folder))),
  deleteImage: eliminar,
  deleteVideo: eliminar,
};

export default SupabaseService;
