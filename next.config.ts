/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Configuración optimizada para Railway
  experimental: {
    optimizeCss: true,
  },
  // Las imágenes se sirven tal cual desde el bucket de medios (sin el optimizador de Next).
  images: {
    unoptimized: true,
  },
  // Configuración para Railway
  poweredByHeader: false,
  // Configuración para manejar SSL en Railway
  // Turnos no se usa en la web pública (ver lib/funciones.ts)
  async redirects() {
    return [
      // /admin no tiene página propia: el panel empieza en el dashboard.
      { source: '/admin', destination: '/admin/dashboard', permanent: false },
      { source: '/admin/schedules/:ruta*', destination: '/admin/dashboard', permanent: false },
      { source: '/mi-horario/:ruta*', destination: '/perfil', permanent: false },
    ];
  },
  async headers() {
    // Solo aplicar headers de seguridad en producción
    if (process.env.NODE_ENV === 'production') {
      return [
        {
          source: '/(.*)',
          headers: [
            {
              key: 'Strict-Transport-Security',
              value: 'max-age=31536000; includeSubDomains; preload'
            },
            {
              key: 'Content-Security-Policy',
              value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://maps.googleapis.com https://maps.gstatic.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com https://fonts.googleapis.com; img-src 'self' data: https: http: https://maps.googleapis.com https://maps.gstatic.com; connect-src 'self' https: wss: https://maps.googleapis.com; frame-src 'self' https://www.google.com https://maps.googleapis.com https://cloud8.vsgtech.co; media-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self';"
            },
            {
              key: 'X-Content-Type-Options',
              value: 'nosniff'
            },
            {
              key: 'X-Frame-Options',
              value: 'SAMEORIGIN'
            },
            {
              key: 'X-XSS-Protection',
              value: '1; mode=block'
            },
            {
              key: 'Referrer-Policy',
              value: 'strict-origin-when-cross-origin'
            }
          ],
        },
      ]
    }
    
    // En desarrollo, no aplicar headers restrictivos
    return []
  },
};

export default nextConfig;