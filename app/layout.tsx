// app/layout.tsx - ACTUALIZACIÓN con AuthProvider
import type React from "react"
import "./globals.css"
import { Figtree } from "next/font/google"
import type { Metadata } from "next"
import { AuthProvider } from "@/contexts/AuthContext"
import { ThemeProvider } from "@/components/theme-provider"

// Figtree: sans humanista de formas abiertas, legible en pantallas pequeñas y con buena cobertura del español.
const fuente = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

// Get the base URL dynamically
const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_BASE_URL) return process.env.NEXT_PUBLIC_BASE_URL
  return 'https://elitecentrocomercial.com.co'
}

export const metadata: Metadata = {
  title: "Centro Comercial Elite | Cali",
  description: "Tiendas, servicios y eventos del Centro Comercial Elite, en Cali, Colombia.",
  keywords: ["centro comercial", "cali", "elite", "shopping", "tiendas", "servicios"],
  authors: [{ name: "Centro Comercial Elite | Cali" }],
  creator: "Centro Comercial Elite | Cali",
  publisher: "Centro Comercial Elite | Cali",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(getBaseUrl()),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Centro Comercial Elite | Cali",
    description: "Tiendas, servicios y eventos del Centro Comercial Elite, en Cali, Colombia.",
    url: getBaseUrl(),
    siteName: 'elite Centro Comercial',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Centro Comercial Elite | Cali",
    description: "Tiendas, servicios y eventos del Centro Comercial Elite, en Cali, Colombia.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content="upgrade-insecure-requests" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body className={`${fuente.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}