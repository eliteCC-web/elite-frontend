"use client";

import { useState } from "react";
import { Radio, X } from "lucide-react";

/** Reproductor flotante de Elite Radio. Empieza cerrado para no tapar el contenido, sobre todo en móvil. */
export function RadioPlayer() {
  const [abierto, setAbierto] = useState(false);

  if (!abierto) {
    return (
      <button
        onClick={() => setAbierto(true)}
        className="fixed bottom-4 right-4 z-50 flex h-12 items-center gap-2 rounded-full bg-secondary-500 px-4 text-sm font-medium text-white shadow-medium transition-colors hover:bg-secondary-900"
        aria-label="Abrir Elite Radio"
      >
        <Radio size={20} aria-hidden="true" />
        Elite Radio
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm" role="region" aria-label="Elite Radio">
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
