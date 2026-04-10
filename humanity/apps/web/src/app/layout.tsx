import type { Metadata } from 'next'
import Script from 'next/script'

export const metadata: Metadata = {
  title: 'The Forge — Showcase & Marketplace pour Designers et Développeurs',
  description:
    'The Forge est la plateforme où les créatifs publient, prévisualisent et collaborent sur leurs projets numériques. Showcase, Mirror Preview, Discussion Lab.',
  keywords: [
    'showcase projets numériques',
    'marketplace design',
    'portfolio créatif',
    'mirror preview',
    'designers',
    'développeurs',
    'collaboration',
    'The Forge',
    'Forgeron',
  ],
  openGraph: {
    title: 'The Forge — Showcase & Marketplace pour Designers et Développeurs',
    description:
      'Publiez, prévisualisez et collaborez sur vos projets numériques.',
    type: 'website',
    url: 'https://theforge.app',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Forge',
    description: 'Publiez, prévisualisez et collaborez sur vos projets numériques.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr-FR" suppressHydrationWarning>
      <head>
        {/* Anti-FOUC */}
        <style>{`html{background:#F5F4F0}html.dark{background:#0A0A0A}`}</style>

        {/* ── CSS from ZIP (served from public/assets/css/) ── */}
        <link rel="stylesheet" href="/assets/css/variables.css" />
        <link rel="stylesheet" href="/assets/css/reset.css" />
        <link rel="stylesheet" href="/assets/css/base.css" />
        <link rel="stylesheet" href="/assets/css/layout.css" />
        <link rel="stylesheet" href="/assets/css/header.css" />
        <link rel="stylesheet" href="/assets/css/menu.css" />
        <link rel="stylesheet" href="/assets/css/hero.css" />
        <link rel="stylesheet" href="/assets/css/cards.css" />
        <link rel="stylesheet" href="/assets/css/sections.css" />
        <link rel="stylesheet" href="/assets/css/faq.css" />
        <link rel="stylesheet" href="/assets/css/news.css" />
        <link rel="stylesheet" href="/assets/css/footer.css" />
        <link rel="stylesheet" href="/assets/css/contact.css" />
        <link rel="stylesheet" href="/assets/css/cursor.css" />
        <link rel="stylesheet" href="/assets/css/animations.css" />

        {/* Favicons */}
        <link rel="icon" href="/assets/images/favicon-32x32.png" sizes="32x32" />
        <link rel="icon" href="/assets/images/favicon-192x192.png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/assets/images/favicon-180x180.png" />
      </head>

      <body className="home bg-white dark:bg-dark" id="top">
        {children}

        {/* ── JS modules from ZIP (deferred, after page load) ── */}
        <Script src="/assets/js/utils.js"      type="module" strategy="afterInteractive" />
        <Script src="/assets/js/cursor.js"     type="module" strategy="afterInteractive" />
        <Script src="/assets/js/menu.js"       type="module" strategy="afterInteractive" />
        <Script src="/assets/js/contact.js"    type="module" strategy="afterInteractive" />
        <Script src="/assets/js/popup.js"      type="module" strategy="afterInteractive" />
        <Script src="/assets/js/faq.js"        type="module" strategy="afterInteractive" />
        <Script src="/assets/js/video.js"      type="module" strategy="afterInteractive" />
        <Script src="/assets/js/darkmode.js"   type="module" strategy="afterInteractive" />
        <Script src="/assets/js/animations.js" type="module" strategy="afterInteractive" />
      </body>
    </html>
  )
}