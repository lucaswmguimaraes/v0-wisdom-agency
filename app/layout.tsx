import type { Metadata } from 'next'
import { Geist, Geist_Mono, Instrument_Serif, DM_Serif_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import './v3.css'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

// Serif editorial só nos destaques em itálico dos títulos
// Brand guide: DM Serif Display para números de stat
const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-stat',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['italic'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://wisdom-agency.vercel.app'),
  title: {
    default: 'Wisdom Agency | Mídia paga e IA aplicada para B2B e DTC',
    template: '%s | Wisdom Agency',
  },
  description:
    'Gestão de mídia paga e IA aplicada para empresas B2B e DTC que investem a partir de R$20 mil por mês. Estratégia e execução nas mesmas mãos, R$20M+ em mídia gerenciada.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Wisdom Agency | Mídia paga operada por quem executa',
    description:
      'Google, Meta e LinkedIn para B2B e DTC, com medição que fecha com o CRM e IA nas rotinas. Converse direto com quem executa.',
    type: 'website',
    locale: 'pt_BR',
    url: 'https://wisdom-agency.vercel.app',
    siteName: 'Wisdom Agency',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Wisdom Agency | Mídia paga e IA aplicada' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} ${dmSerif.variable} bg-background`}>
      <head>
        {/* Marca o documento antes da pintura para os reveals não piscarem (sem JS, tudo aparece) */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js-reveal')" }} />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://connect.facebook.net" />
        {/* GTM — head snippet (inline para garantir carregamento síncrono) */}
        <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-NZQ7KGTK');` }} />
      </head>
      <body className="font-sans antialiased">
        {/* GTM — noscript fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NZQ7KGTK"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
