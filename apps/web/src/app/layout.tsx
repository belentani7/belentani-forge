import { Inter, JetBrains_Mono } from 'next/font/google';

import type { Metadata, Viewport } from 'next';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: 'BELENTANI — AI Systems Engineer, Trust & Safety, Creative Technologist',
    template: '%s | BELENTANI',
  },
  description: 'Pedro Marcos Santos Belentani — AI Systems Engineer, Trust & Safety Specialist (6+ years), Creative Technologist (3D WebGL + Music Production). Portfolio, University, Labs.',
  keywords: ['AI Systems Engineer', 'Trust & Safety', 'Creative Technologist', 'WebGL', 'Three.js', 'Cybersecurity', 'BELENTANI'],
  authors: [{ name: 'Pedro Marcos Santos Belentani' }],
  creator: 'BELENTANI',
  publisher: 'BELENTANI',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://belentani.es',
    siteName: 'BELENTANI',
    title: 'BELENTANI — AI Systems Engineer & Creative Technologist',
    description: 'Portfolio, Universidad de Ciberseguridad, Laboratorios WebGL',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'BELENTANI Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BELENTANI',
    description: 'AI Systems Engineer, Trust & Safety, Creative Technologist',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5, // Allow zoom for accessibility
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://belentani.es" />
        <link rel="dns-prefetch" href="https://belentani.es" />
      </head>
      <body className="min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)] antialiased">
        {children}
      </body>
    </html>
  );
}