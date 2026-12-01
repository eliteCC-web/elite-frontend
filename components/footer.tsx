import Link from "next/link";
import { Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";
import Isotipo from "@/components/ui/Isotipo";

const REDES = [
  { href: "https://www.facebook.com/CentroComercialElite", nombre: "Facebook", icono: <Facebook size={20} aria-hidden="true" /> },
  { href: "https://www.instagram.com/elitecentrocomercial/", nombre: "Instagram", icono: <Instagram size={20} aria-hidden="true" /> },
  { href: "https://www.tiktok.com/@elitecali?_t=ZS-8xgMvJe8Nlq&_r=1", nombre: "TikTok", icono: <TikTokIcon /> },
];

/** Enlaces a redes sociales: mismo tamaño táctil (44 px) y mismo estilo en todo el sitio. */
export function RedesSociales({ oscuro = false }: { oscuro?: boolean }) {
  return (
    <ul className="flex gap-2">
      {REDES.map((r) => (
        <li key={r.nombre}>
          <a
            href={r.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={r.nombre}
            className={
              oscuro
                ? "flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                : "flex h-11 w-11 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
            }
          >
            {r.icono}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 text-neutral-800">
      <div className="container-modern py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <Isotipo size={44} />
            </div>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-neutral-600">
              Compras, comida y planes para toda la familia en el corazón de Cali.
            </p>
            <RedesSociales />
          </div>

          <nav className="md:col-span-3" aria-label="Pie de página">
            <h2 className="t-eyebrow mb-4">Explora</h2>
            <ul className="space-y-1">
              <FooterLink href="/tiendas">Tiendas</FooterLink>
              <FooterLink href="/servicios">Servicios</FooterLink>
              <FooterLink href="/eventos">Eventos</FooterLink>
              <FooterLink href="/nosotros">Nosotros</FooterLink>
              <FooterLink href="/servicios-elite">Servicios Elite</FooterLink>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="t-eyebrow mb-4">Contacto</h2>
            <ul className="space-y-3 text-sm text-neutral-700">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 text-primary-500" aria-hidden="true" />
                <span>Calle 14 con Carrera 7, Cali</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary-500" aria-hidden="true" />
                <a href="tel:+573225283206" className="hover:underline">322 5283206</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary-500" aria-hidden="true" />
                <a href="mailto:elitecc.soporte@gmail.com" className="break-all hover:underline">elitecc.soporte@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200">
        {/* id usado por RadioPlayer: la radio flotante sube para no tapar esta franja. */}
        <div id="pie-legal" className="container-modern flex flex-col items-start justify-between gap-2 py-5 text-sm text-neutral-500 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} Centro Comercial Elite. Todos los derechos reservados.</p>
            <p className="text-xs text-neutral-400">
              Desarrollado por <span className="font-medium text-neutral-500">Horizonte Labs S.A.S.</span> ·{' '}
              <a href="https://wa.me/573173503132" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[32px] items-center hover:text-neutral-900">
                +57 317 350 3132
              </a>
            </p>
          </div>
          <div className="flex gap-5">
            <Link href="/privacidad" className="flex min-h-[44px] items-center hover:text-neutral-900">Privacidad</Link>
            <Link href="/terminos" className="flex min-h-[44px] items-center hover:text-neutral-900">Términos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="flex min-h-[40px] items-center text-sm text-neutral-700 transition-colors hover:text-primary-600">
        {children}
      </Link>
    </li>
  );
}

function TikTokIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}
