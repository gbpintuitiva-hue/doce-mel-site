import type { Metadata } from 'next'
import { Navbar, Footer, ScrollToTop, WhatsAppButton } from '@/components'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'Doce Mel - Panificadora & Confeitaria Premium',
  description:
    'Descubra o sabor autêntico de pães, bolos e doces produzidos diariamente com os melhores ingredientes. Doce Mel - Qualidade Premium Garantida.',
  keywords: [
    'padaria',
    'confeitaria',
    'pão',
    'bolo',
    'doces',
    'artesanal',
    'premium',
    'São Paulo',
  ],
  authors: [{ name: 'Doce Mel' }],
  viewport: 'width=device-width, initial-scale=1.0',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://docemel.com.br',
    siteName: 'Doce Mel',
    title: 'Doce Mel - Panificadora & Confeitaria Premium',
    description: 'Descubra o sabor autêntico de pães, bolos e doces artesanais.',
    images: [
      {
        url: 'https://docemel.com.br/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Doce Mel - Panificadora & Confeitaria Premium',
    description: 'Descubra o sabor autêntico de pães, bolos e doces artesanais.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Poppins:wght@300;400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#F6B800" />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
        <ScrollToTop />
        <WhatsAppButton />
        <Toaster position="top-right" />
      </body>
    </html>
  )
}
