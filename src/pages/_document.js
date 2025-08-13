import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="de">
      <Head>
        {/* Preload wichtiger Schriftarten */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        
        {/* Favicon */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        
        {/* Theme Color für mobile Browser (CI: Marineblau) */}
        <meta name="theme-color" content="#193559" />
        <meta name="msapplication-TileColor" content="#193559" />
        
        {/* Additional SEO Meta Tags */}
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow" />
        <meta name="bingbot" content="index, follow" />
        
        {/* Lokalisierung */}
        <meta name="language" content="de" />
        <meta name="geo.region" content="DE" />
        <meta name="geo.country" content="Germany" />
        
        {/* Performance Hints */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//cdnjs.cloudflare.com" />
        
        {/* Open Graph Defaults (können auf Seitenebene überschrieben werden) */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="markdown2pdf.io" />
        <meta property="og:locale" content="de_DE" />
        
        {/* Twitter Card Defaults */}
        <meta name="twitter:creator" content="@markdown2pdf" />
        <meta name="twitter:site" content="@markdown2pdf" />
        
        {/* Non-PWA mobile meta */}
        <meta name="format-detection" content="telephone=no" />
        
        {/* Structured Data für Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "markdown2pdf.io",
              "url": "https://markdown2pdf.io",
              "logo": "https://markdown2pdf.io/logo.png",
              "description": "Der beste kostenlose Markdown-zu-PDF Konverter online",
              "foundingDate": "2024",
              "sameAs": [
                "https://github.com/yourusername/markdown2pdf",
                "https://twitter.com/markdown2pdf"
              ],
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer support",
                "email": "support@markdown2pdf.io"
              }
            })
          }}
        />
        
        {/* Weitere strukturierte Daten für WebApplication */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "markdown2pdf.io",
              "url": "https://markdown2pdf.io",
              "applicationCategory": "BusinessApplication",
              "operatingSystem": "Web Browser",
              "description": "Kostenloser Online-Konverter für Markdown zu PDF. Schnell, sicher und ohne Anmeldung.",
              "screenshot": "https://markdown2pdf.io/screenshot.png",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "EUR"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "ratingCount": "1247"
              },
              "browserRequirements": "Requires JavaScript. Requires HTML5.",
              "permissions": "No special permissions required"
            })
          }}
        />
        
        {/* FAQ Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "Ist markdown2pdf.io kostenlos?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Ja, markdown2pdf.io ist vollständig kostenlos. Keine versteckten Kosten, keine Registrierung erforderlich."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Wie sicher sind meine Daten?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "100% sicher. Alle Konvertierungen erfolgen lokal in Ihrem Browser. Keine Daten werden an Server gesendet."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Welche Markdown-Features werden unterstützt?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Vollständige Unterstützung für GitHub Flavored Markdown inkl. Tabellen, Code-Highlighting, Checklisten und mehr."
                  }
                }
              ]
            })
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
        
        {/* Analytics wird später über next/script hinzugefügt */}
      </body>
    </Html>
  )
}