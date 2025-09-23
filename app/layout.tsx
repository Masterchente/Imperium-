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
              <div className="flex items-center justify-between p-2 text-sm font-medium">
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2 17h20v2H2zm1.15-4.05L4 11.47l.85 1.48L5.5 12l-.35-.95L4 11.47l-.85 1.48L2.5 12l.65-.53zm3.7 0L7.7 11.47l.85 1.48L9.2 12l-.35-.95L7.7 11.47l-.85 1.48L6.2 12l.65-.53zm3.7 0l.85-1.48.85 1.48L12.9 12l-.35-.95-.85-1.48-.85 1.48L10.2 12l.65-.53z" />
                  </svg>
                </div>
                <div className="flex items-center gap-1">
                  <div className="flex gap-1">
                    <div className="w-1 h-3 bg-black rounded-full"></div>
                    <div className="w-1 h-3 bg-black rounded-full"></div>
                    <div className="w-1 h-3 bg-black rounded-full"></div>
                    <div className="w-1 h-3 bg-gray-300 rounded-full"></div>
                  </div>
                  <svg className="w-6 h-3 ml-1" viewBox="0 0 24 12" fill="currentColor">
                    <rect x="1" y="3" width="18" height="6" rx="2" fill="none" stroke="currentColor" strokeWidth="1" />
                    <rect x="20" y="5" width="2" height="2" rx="1" fill="currentColor" />
                  </svg>
                </div>
              </div>
              {children}
            </div>
          </Suspense>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
