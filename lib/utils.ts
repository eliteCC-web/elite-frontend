// lib/utils.ts - Utilidades del proyecto
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export function formatDateTime(date: string | Date): string {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(price)
}

export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3')
  }
  return phone
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength).trim() + '...'
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePhone(phone: string): boolean {
  const phoneRegex = /^\d{7,15}$/
  return phoneRegex.test(phone.replace(/\D/g, ''))
}

// Dirección pública de un archivo de medios (imágenes y videos del sitio), servido desde el bucket R2.
// Acepta las rutas antiguas con el prefijo del bucket ("elitecc-web//archivo.png").
export const getPublicUrl = (path: string) => {
  const base = (process.env.NEXT_PUBLIC_MEDIA_URL || '/media').replace(/\/$/, '');
  const clave = path.replace(/^\/+/, '').replace(/^elitecc-web\/+/, '').replace(/\/{2,}/g, '/');
  return `${base}/${clave}`;
};

/** Número de local para mostrar, o null si aún no se conoce (se guardan como "SN-…"). */
export const numeroLocal = (storeNumber?: string | null) =>
  storeNumber && !/^SN-/i.test(storeNumber) ? storeNumber : null;
