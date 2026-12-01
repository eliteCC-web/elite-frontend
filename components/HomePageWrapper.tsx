interface HomePageWrapperProps {
  children: React.ReactNode;
}

/** Contenedor principal de las páginas públicas. La barra de navegación es sticky, no necesita relleno. */
export default function HomePageWrapper({ children }: HomePageWrapperProps) {
  return <main id="contenido" className="min-h-[60vh]">{children}</main>;
}
