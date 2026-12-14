import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://ferramentas.itbooster.com.br'),
  title: 'Ferramentas Gratis Online - 21 Utilitarios Sem Cadastro',
  description:
    'Colecao com 21 ferramentas online 100% gratuitas: editor de imagens, PDF, calculadoras, gerador de senhas, QR Code, audio e muito mais. Tudo no navegador, sem instalar nada.',
  keywords: [
    'ferramentas online gratis',
    'utilitarios online',
    'ferramentas sem cadastro',
    'editor online',
    'calculadora online',
    'conversor online',
    'gerador de senha',
    'qr code gratis',
  ],
  openGraph: {
    title: 'Ferramentas Gratis Online - 21 Utilitarios Sem Cadastro',
    description:
      'Colecao com 21 ferramentas online 100% gratuitas que funcionam direto no navegador.',
    type: 'website',
    locale: 'pt_BR',
  },
  icons: { icon: '/favicon.svg' },
  alternates: {
    canonical: '/',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta
          name="google-site-verification"
          content="g2j9tWloBrGZ-oCb6MY8FrrmECMt99GC-n6wikiCKHE"
        />
        <meta name="google-adsense-account" content="ca-pub-6549371812887411" />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-PWWWYZNG3G"
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-PWWWYZNG3G");',
          }}
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6549371812887411"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  )
}
