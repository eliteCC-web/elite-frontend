"use client";

import { MapPin, Phone, Mail, Navigation } from "lucide-react";

export function MapSection() {
  return (
    <section className="section border-t border-neutral-200 bg-neutral-50" aria-labelledby="titulo-visitanos">
      <div className="container-modern grid gap-8 lg:grid-cols-5 lg:gap-12">
        <div className="lg:col-span-2">
          <p className="t-eyebrow mb-2">Ubicación</p>
          <h2 id="titulo-visitanos" className="t-h2">Visítanos</h2>
          <ul className="mt-6 space-y-5">
            <li className="flex gap-3">
              <MapPin size={20} className="mt-0.5 text-neutral-400" aria-hidden="true" />
              <div>
                <p className="font-medium text-neutral-900">Dirección</p>
                <p className="t-small">Calle 14 con Carrera 7, Santiago de Cali, Valle del Cauca</p>
              </div>
            </li>
            <li className="flex gap-3">
              <Phone size={20} className="mt-0.5 text-neutral-400" aria-hidden="true" />
              <div>
                <p className="font-medium text-neutral-900">Teléfono</p>
                <a href="tel:+573225283206" className="t-small hover:underline">322 5283206</a>
              </div>
            </li>
            <li className="flex gap-3">
              <Mail size={20} className="mt-0.5 text-neutral-400" aria-hidden="true" />
              <div>
                <p className="font-medium text-neutral-900">Correo</p>
                <a href="mailto:elitecc.soporte@gmail.com" className="t-small break-all hover:underline">elitecc.soporte@gmail.com</a>
              </div>
            </li>
          </ul>
          <a
            href="https://maps.app.goo.gl/GyCbMBSnxi3MG5GH8"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-7"
          >
            <Navigation size={20} aria-hidden="true" />
            Cómo llegar
          </a>
        </div>

        <div className="lg:col-span-3">
          <div className="aspect-[4/3] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 sm:aspect-[16/10]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1991.2920977143347!2d-76.53063126151838!3d3.450799399130917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e30a666f7a4acd7%3A0x245ce04ad23ac3bd!2sCentro%20Comercial%20Elite!5e0!3m2!1ses!2sco!4v1750983813900!5m2!1ses!2sco"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Mapa: Centro Comercial Elite, Calle 14 con Carrera 7, Cali"
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
