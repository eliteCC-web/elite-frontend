'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, Store, CalendarDays, Info, LogOut, ShieldCheck, ConciergeBell, ChevronDown, UserRound } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import Isotipo from '@/components/ui/Isotipo';
import { RedesSociales } from '@/components/footer';

const ENLACES = [
  { href: '/tiendas', texto: 'Tiendas', icono: Store },
  { href: '/servicios', texto: 'Servicios', icono: ConciergeBell },
  { href: '/eventos', texto: 'Eventos', icono: CalendarDays },
  { href: '/nosotros', texto: 'Nosotros', icono: Info },
];

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [usuarioAbierto, setUsuarioAbierto] = useState(false);
  const { user, isAuthenticated, hasRole, logout } = useAuth();
  const pathname = usePathname();
  const refUsuario = useRef<HTMLDivElement>(null);

  // Cerrar menús al cambiar de ruta
  useEffect(() => {
    setMenuAbierto(false);
    setUsuarioAbierto(false);
  }, [pathname]);

  // Bloquear el scroll del fondo con el menú móvil abierto y cerrar con Escape
  useEffect(() => {
    document.body.style.overflow = menuAbierto ? 'hidden' : '';
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuAbierto(false);
        setUsuarioAbierto(false);
      }
    };
    window.addEventListener('keydown', alTeclear);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', alTeclear);
    };
  }, [menuAbierto]);

  // Cerrar el menú de usuario al hacer clic fuera
  useEffect(() => {
    if (!usuarioAbierto) return;
    const alHacerClic = (e: MouseEvent) => {
      if (refUsuario.current && !refUsuario.current.contains(e.target as Node)) setUsuarioAbierto(false);
    };
    document.addEventListener('mousedown', alHacerClic);
    return () => document.removeEventListener('mousedown', alHacerClic);
  }, [usuarioAbierto]);

  const activo = (href: string) => pathname === href || pathname.startsWith(href + '/');
  const inicial = user?.firstName?.charAt(0)?.toUpperCase() || 'U';

  return (
    <>
      <header className="sticky top-0 z-[100] border-b border-neutral-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="container-modern flex h-16 items-center justify-between gap-4 lg:h-[76px]">
          {/* Marca */}
          <Link href="/" className="flex min-h-[44px] items-center gap-2.5" aria-label="Centro Comercial Elite, ir al inicio">
            <Isotipo size={38} className="lg:hidden" />
            <Isotipo size={46} className="hidden lg:inline-flex" />
            <span className="hidden border-l border-neutral-200 pl-3 text-[13px] font-medium leading-tight text-neutral-500 sm:block">
              Centro Comercial<br />Cali
            </span>
          </Link>

          {/* Navegación de escritorio */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
            {ENLACES.map(({ href, texto }) => (
              <Link
                key={href}
                href={href}
                aria-current={activo(href) ? 'page' : undefined}
                className={cn('nav-link', activo(href) && 'nav-link-active')}
              >
                {texto}
              </Link>
            ))}
          </nav>

          {/* Cuenta (escritorio) */}
          <div className="hidden items-center gap-2 lg:flex">
            {isAuthenticated && user ? (
              <>
                {hasRole('ADMIN') && (
                  <Link href="/admin/dashboard" className="btn-outline btn-sm">
                    <ShieldCheck size={16} aria-hidden="true" />
                    Administración
                  </Link>
                )}
                <div className="relative" ref={refUsuario}>
                  <button
                    onClick={() => setUsuarioAbierto(!usuarioAbierto)}
                    aria-expanded={usuarioAbierto}
                    aria-haspopup="menu"
                    className="flex min-h-[44px] items-center gap-2 rounded-lg px-2 hover:bg-neutral-100"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary-500 text-sm font-semibold text-white">
                      {inicial}
                    </span>
                    <span className="max-w-[8rem] truncate text-sm font-medium text-neutral-700">{user.firstName || 'Usuario'}</span>
                    <ChevronDown size={16} className={cn('text-neutral-500 transition-transform', usuarioAbierto && 'rotate-180')} aria-hidden="true" />
                  </button>
                  {usuarioAbierto && (
                    <div role="menu" className="dropdown animate-in">
                      <div className="border-b border-neutral-100 px-4 pb-3 pt-2">
                        <p className="truncate text-sm font-semibold text-neutral-900">
                          {user.firstName} {user.lastName}
                        </p>
                        <p className="truncate text-sm text-neutral-500">{user.email}</p>
                      </div>
                      <div className="pt-2">
                        <Link role="menuitem" href="/perfil" className="dropdown-item">
                          <UserRound size={20} aria-hidden="true" />
                          Mi perfil
                        </Link>
                        {hasRole('ADMIN') && (
                          <Link role="menuitem" href="/admin" className="dropdown-item">
                            <ShieldCheck size={20} aria-hidden="true" />
                            Panel de administración
                          </Link>
                        )}
                        <button
                          role="menuitem"
                          onClick={() => {
                            setUsuarioAbierto(false);
                            logout();
                          }}
                          className="dropdown-item w-[calc(100%-1rem)] text-red-600 hover:bg-red-50"
                        >
                          <LogOut size={20} aria-hidden="true" />
                          Cerrar sesión
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link href="/login" className="btn-ghost btn-sm">
                  Iniciar sesión
                </Link>
                <Link href="/register" className="btn-primary btn-sm">
                  Registrarse
                </Link>
              </>
            )}
          </div>

          {/* Botón del menú móvil */}
          <button
            onClick={() => setMenuAbierto(true)}
            aria-label="Abrir menú"
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-neutral-800 hover:bg-neutral-100 lg:hidden"
          >
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Menú móvil */}
      {menuAbierto && (
        <div className="fixed inset-0 z-[200] lg:hidden" role="dialog" aria-modal="true" aria-label="Menú">
          <div className="absolute inset-0 bg-neutral-900/40" onClick={() => setMenuAbierto(false)} />
          <div
            id="menu-movil"
            className="absolute right-0 top-0 flex h-full w-full max-w-xs animate-in flex-col bg-white shadow-strong"
          >
            <div className="flex h-16 items-center justify-between border-b border-neutral-200 px-4">
              <Isotipo size={34} />
              <button
                onClick={() => setMenuAbierto(false)}
                aria-label="Cerrar menú"
                className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-neutral-700 hover:bg-neutral-100"
              >
                <X size={24} aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3" aria-label="Principal">
              <ul className="space-y-1">
                {ENLACES.map(({ href, texto, icono: Icono }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={activo(href) ? 'page' : undefined}
                      className={cn('nav-link gap-3 px-3 text-base', activo(href) && 'nav-link-active')}
                    >
                      <Icono size={20} aria-hidden="true" />
                      {texto}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-4 border-t border-neutral-200 pt-4">
                {isAuthenticated && user ? (
                  <>
                    <div className="mb-2 flex items-center gap-3 px-3 py-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-500 font-semibold text-white">
                        {inicial}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {user.firstName} {user.lastName}
                        </p>
                        <p className="truncate text-sm text-neutral-500">{user.email}</p>
                      </div>
                    </div>
                    <ul className="space-y-1">
                      <li>
                        <Link href="/perfil" className="nav-link gap-3 px-3 text-base">
                          <UserRound size={20} aria-hidden="true" />
                          Mi perfil
                        </Link>
                      </li>
                      {hasRole('ADMIN') && (
                        <li>
                          <Link href="/admin" className="nav-link gap-3 px-3 text-base">
                            <ShieldCheck size={20} aria-hidden="true" />
                            Panel de administración
                          </Link>
                        </li>
                      )}
                      <li>
                        <button
                          onClick={() => {
                            setMenuAbierto(false);
                            logout();
                          }}
                          className="nav-link w-full gap-3 px-3 text-base text-red-600 hover:bg-red-50 hover:text-red-700"
                        >
                          <LogOut size={20} aria-hidden="true" />
                          Cerrar sesión
                        </button>
                      </li>
                    </ul>
                  </>
                ) : (
                  <div className="grid gap-2 px-1">
                    <Link href="/register" className="btn-primary btn-lg">
                      Registrarse
                    </Link>
                    <Link href="/login" className="btn-outline btn-lg">
                      Iniciar sesión
                    </Link>
                  </div>
                )}
              </div>
            </nav>

            <div className="border-t border-neutral-200 p-4">
              <p className="mb-2 text-xs font-medium text-neutral-500">Síguenos</p>
              <RedesSociales />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
