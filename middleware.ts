import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Una sola dirección para Google: www redirige (301) a la dirección sin www.
  const host = [request.headers.get('x-forwarded-host'), request.headers.get('host'), request.nextUrl.hostname].find((h) => h?.startsWith('www.'))
  if (host) {
    const url = request.nextUrl.clone()
    url.host = host.slice(4)
    url.protocol = 'https'
    url.port = ''
    return NextResponse.redirect(url, 301)
  }

  // Force HTTPS in production
  if (process.env.NODE_ENV === 'production') {
    const hostname = request.headers.get('host')
    const protocol = request.headers.get('x-forwarded-proto')
    
    // Only redirect if we're not already on HTTPS
    if (protocol === 'http') {
      const url = request.nextUrl.clone()
      url.protocol = 'https'
      return NextResponse.redirect(url)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
} 