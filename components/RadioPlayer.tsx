"use client";

import { useEffect, useState } from "react";
import { Radio, X } from "lucide-react";

/** Reproductor flotante de Elite Radio. Empieza cerrado para no tapar el contenido, sobre todo en móvil. */
export function RadioPlayer() {
  const [abierto, setAbierto] = useState(false);
  const [visible, setVisible] = useState(false);
  // Cuánto subir para no tapar la franja final del pie (Privacidad / Términos).
  const [elevar, setElevar] = useState(0);

  // El botón aparece cuando se deja atrás la portada.
  useEffect(() => {
    const revisar = () => {
      setVisible(window.scrollY > window.innerHeight * 0.9);
      const pie = document.getElementById("pie-legal");
      setElevar(pie ? Math.max(0, Math.round(window.innerHeight - pie.getBoundingClientRect().top)) : 0);
    };
    revisar();
    window.addEventListener("scroll", revisar, { passive: true });
    window.addEventListener("resize", revisar);
    return () => {
      window.removeEventListener("scroll", revisar);
      window.removeEventListener("resize", revisar);
    };
  }, []);

  const posicion = { bottom: 16 + elevar };

  if (!abierto) {
    if (!visible) return null;
    return (
      <button
        onClick={() => setAbierto(true)}
        style={posicion}
        className="group fixed right-4 z-50 flex h-14 animate-in items-center gap-3 rounded-full bg-primary-500 pl-2 pr-5 text-white shadow-strong ring-4 ring-primary-500/15 transition hover:bg-primary-600 hover:ring-primary-500/25"
        aria-label="Escuchar Elite Radio en vivo"
      >
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
          <Radio size={20} aria-hidden="true" />
          <span className="absolute right-1 top-1 flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
          </span>
        </span>
        <span className="flex flex-col items-start leading-tight">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80">En vivo</span>
          <span className="text-sm font-semibold">Elite Radio</span>
        </span>
      </button>
    );
  }

  return (
    <div style={posicion} className="fixed right-4 z-50 w-[calc(100vw-2rem)] max-w-sm" role="region" aria-label="Elite Radio">
      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-strong">
        <div className="flex items-center justify-between bg-secondary-500 py-1 pl-4 pr-1 text-white">
          <span className="flex items-center gap-2 text-sm font-medium">
            <span className="flex h-3.5 items-end gap-[3px]" aria-hidden="true">
              <span className="soundbar" /><span className="soundbar" /><span className="soundbar" /><span className="soundbar" />
            </span>
            Elite Radio
          </span>
          <button
            onClick={() => setAbierto(false)}
            aria-label="Cerrar reproductor"
            className="flex h-11 w-11 items-center justify-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <iframe
          src="https://cloud8.vsgtech.co/cp/widgets/player/single/?p=8072"
          height="110"
          width="100%"
          scrolling="no"
          allow="autoplay"
          style={{ border: "none", display: "block" }}
          title="Reproductor de Elite Radio"
        />
      </div>
    </div>
  );
}
