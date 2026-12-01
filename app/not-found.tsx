import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="container-modern flex min-h-[60vh] flex-col items-start justify-center py-16">
        <p className="t-eyebrow mb-3">Error 404</p>
        <h1 className="t-h1">No encontramos esta página</h1>
        <p className="t-lead mt-3 max-w-lectura">
          Es posible que el enlace esté desactualizado o que la página ya no exista.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">Ir al inicio</Link>
          <Link href="/tiendas" className="btn-outline">Ver tiendas</Link>
          <Link href="/eventos" className="btn-outline">Ver eventos</Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
