import type { ReactNode } from 'react'
import type { Viewport, Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { RootProvider } from 'fumadocs-ui/provider/next'
import { baseUrl, asset, createMetadata } from '@/lib/metadata'
import { Footer } from '@/components/footer'
import './globals.css'

const geist = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
})

const mono = Geist_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = createMetadata({
  title: {
    template: '%s | Hackathon',
    default: 'Documentación de la Hackatón',
  },
  description: 'Toda la documentación necesaria para comenzar el hackathon.',
  metadataBase: new URL(baseUrl),
  icons: [{ url: asset('/images/favicon.png'), sizes: 'any', type: 'image/png' }],
})

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
    { media: '(prefers-color-scheme: light)', color: '#fff' },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${geist.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <RootProvider>
          {children}
        </RootProvider>
        <Footer />
      </body>
    </html>
  )
}
