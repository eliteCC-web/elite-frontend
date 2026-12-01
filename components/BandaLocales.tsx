import { MessageCircle } from 'lucide-react';
import { getPublicUrl } from '@/lib/utils';

const WHATSAPP =
  'https://wa.me/573177207287?text=Soy%20comerciante,%20estoy%20interesado%20en%20alg%C3%BAn%20local%20disponible%20en%20Elite';

/** Invita a marcas y comerciantes a tener un local en Elite. */
export function BandaLocales() {
  return (
    <section className="bg-neutral-50 py-10 sm:py-12 lg:py-14" aria-labelledby="titulo-locales">
      <div className="container-modern">
        <div className="grid items-center overflow-hidden rounded-2xl border border-neutral-200 bg-white lg:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getPublicUrl('elitecc-web//marcas.png')}
            alt="Tu marca en el lugar indicado: alquila espacios en Elite"
            loading="lazy"
            className="aspect-[16/9] h-full w-full object-cover lg:order-2"
          />
          <div className="p-6 sm:p-8 lg:p-10">
            <p className="t-eyebrow mb-2">Para marcas y comerciantes</p>
            <h2 id="titulo-locales" className="t-h2">Tu marca, en el lugar indicado</h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-neutral-600">
              Ubica tu negocio en pleno centro de Cali, donde la ciudad viene a comprar. Alquila un local o súmate a las ofertas comerciales de Elite.
            </p>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-lg btn-primary mt-6">
              <MessageCircle size={20} aria-hidden="true" />
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
