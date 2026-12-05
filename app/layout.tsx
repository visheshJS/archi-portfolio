import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import './globals.css'

// TeX Gyre Adventor is a free geometric face metric-compatible with Century Gothic.
// It is used only where Century Gothic itself is not installed (see --font-sans).
const gothic = localFont({
  src: [
    { path: './fonts/adventor-regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/adventor-italic.woff2', weight: '400', style: 'italic' },
    { path: './fonts/adventor-bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-gothic',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Aayesha Kohli — Architecture Portfolio',
    template: '%s — Aayesha Kohli',
  },
  description:
    'Architecture portfolio of Aayesha Kohli, a fourth-year architecture student at Banasthali Vidyapith. Selected works from 2023–2026: Borstal School, Shopping Complex, Container House, Tibetan Refuge Habitat, and an archive of paintings, printmaking, sketches and photography.',
  keywords: ['Aayesha Kohli', 'architecture portfolio', 'architecture student', 'Banasthali Vidyapith', 'Borstal School', 'Container House', 'Tibetan Refuge Habitat'],
  authors: [{ name: 'Aayesha Kohli' }],
  generator: 'v0.app',
  openGraph: {
    title: 'Aayesha Kohli — Architecture Portfolio',
    description: 'Selected works from 2023–2026.',
    type: 'website',
    images: ['/images/container-house/cover/container-house-cover-render.webp'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7eee8',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" id="top" className={`${gothic.variable} bg-background`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
