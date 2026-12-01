"use client";

import Link from "next/link";
import { useState } from "react";
import { MapPin } from "lucide-react";

interface VideoSectionProps {
  videoSrc: string;
  posterSrc?: string;
  title: string;
  description?: string;
}

/**
 * Sección de video de la portada, a todo el ancho sobre fondo oscuro.
 * Solo aparece cuando el archivo existe y carga.
 */
export function VideoSection({ videoSrc, posterSrc, title, description }: VideoSectionProps) {
  const [estado, setEstado] = useState<"comprobando" | "ok" | "error">("comprobando");
  if (estado === "error") return null;

  return (
    <section
      className={estado === "ok" ? "border-t border-neutral-200 bg-white py-12 sm:py-14 lg:py-20" : "hidden"}
      aria-labelledby="titulo-video"
    >
      <div className="container-modern grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary-500">Conoce Elite</p>
          <h2 id="titulo-video" className="t-h2">{title}</h2>
          {description && <p className="mt-3 text-base leading-relaxed text-neutral-600">{description}</p>}
          <Link
            href="#visitanos"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-neutral-300 px-4 font-medium text-neutral-800 transition-colors hover:bg-neutral-50"
          >
            <MapPin size={20} className="text-primary-500" aria-hidden="true" />
            Cómo llegar
          </Link>
        </div>
        <div className="overflow-hidden rounded-2xl bg-neutral-900 shadow-medium">
          <video
            className="aspect-video w-full"
            src={videoSrc}
            poster={posterSrc}
            controls
            playsInline
            preload="metadata"
            onLoadedMetadata={() => setEstado("ok")}
            onError={() => setEstado("error")}
          >
            Tu navegador no puede reproducir este video.
          </video>
        </div>
      </div>
    </section>
  );
}
