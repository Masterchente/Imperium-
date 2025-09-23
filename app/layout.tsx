import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "IMPERIUM - Wallet Digital",
  description: "La seguridad del banco con la rapidez del cash",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <div className="min-h-screen bg-gray-100">
          <Suspense fallback={<div>Loading...</div>}>
            <div className="mx-auto max-w-md bg-white min-h-screen relative">
             
              {children}
            </div>
          </Suspense>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
