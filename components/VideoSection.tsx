"use client";

import { useState } from "react";

interface VideoSectionProps {
  videoSrc: string;
  posterSrc?: string;
  title: string;
  description?: string;
}

/**
 * Sección de video de la portada. Solo aparece cuando el archivo existe y carga:
 * mientras el video no esté subido al almacenamiento, no ocupa espacio ni muestra un reproductor vacío.
 */
export function VideoSection({ videoSrc, posterSrc, title, description }: VideoSectionProps) {
  const [estado, setEstado] = useState<"comprobando" | "ok" | "error">("comprobando");
  if (estado === "error") return null;

  return (
    <section className={estado === "ok" ? "section bg-neutral-50" : "hidden"} aria-labelledby="titulo-video">
      <div className="container-modern">
        <div className="mb-6 max-w-lectura">
          <h2 id="titulo-video" className="t-h2">{title}</h2>
          {description && <p className="t-lead mt-2">{description}</p>}
        </div>
        <div className="overflow-hidden rounded-xl bg-neutral-900 shadow-medium">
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
