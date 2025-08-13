import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { FileText, Heart } from 'lucide-react';

const Layout = ({ 
  children, 
  title = 'Free Markdown to PDF Converter Online - No Registration Required', 
  description = 'Convert your markdown files to PDF instantly. Free online tool, no registration required, secure conversion in your browser. Perfect for bloggers, students, and content creators.',
  keywords = 'markdown to pdf converter, markdown to pdf online, convert markdown to pdf, markdown pdf converter, md to pdf converter, markdown to pdf free, free markdown converter, online markdown to pdf',
  canonical = 'https://markdown2pdf.io'
}) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* SEO Meta Tags */}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://markdown2pdf.io" />
        <meta property="og:image" content="https://markdown2pdf.io/og-image.png" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content="https://markdown2pdf.io/twitter-image.png" />
        
        {/* Keywords für SEO */}
        <meta name="keywords" content="markdown to pdf, convert markdown, md to pdf, markdown converter, github markdown, documentation pdf, readme to pdf, markdown2pdf" />
        <meta name="author" content="markdown2pdf.io" />
        <link rel="canonical" href="https://markdown2pdf.io" />
        
        {/* Schema.org Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'markdown2pdf.io',
              description: 'Der beste kostenlose Markdown-zu-PDF Konverter online',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web Browser',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'EUR',
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                ratingCount: '1247',
              },
            }),
          }}
        />
      </Head>

      <div className="min-h-screen bg-white dark:bg-gray-900" style={{backgroundColor: '#F8F9FA'}}>
        {/* Navigation Header - Apple Style (Brand: Marineblau Header) */}
        <header className="sticky top-0 z-50 w-full border-b" style={{backgroundColor: '#193559', borderBottomColor: '#2d4a6b'}}>
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link href="/">
                <div className="flex items-center space-x-2 cursor-pointer">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{backgroundColor: '#C99412'}}>
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <h1 className="text-xl font-semibold text-white">
                    markdown2pdf.io
                  </h1>
                </div>
              </Link>

              {/* Navigation Links - versteckt auf Mobile */}
              <div className="hidden md:flex items-center space-x-8">
                <Link
                  href="/"
                  className="font-medium transition-colors duration-200 hover:opacity-80"
                  style={{color: 'rgba(255, 255, 255, 0.9)'}}
                  onMouseOver={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.7)'}
                  onMouseOut={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.9)'}
                >
                  Converter
                </Link>
                <Link
                  href="/blog"
                  className="font-medium transition-colors duration-200 hover:opacity-80"
                  style={{color: 'rgba(255, 255, 255, 0.9)'}}
                  onMouseOver={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.7)'}
                  onMouseOut={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.9)'}
                >
                  Blog
                </Link>
                <Link
                  href="/help"
                  className="font-medium transition-colors duration-200 hover:opacity-80"
                  style={{color: 'rgba(255, 255, 255, 0.9)'}}
                  onMouseOver={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.7)'}
                  onMouseOut={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.9)'}
                >
                  Hilfe
                </Link>
                <Link
                  href="/features"
                  className="font-medium transition-colors duration-200 hover:opacity-80"
                  style={{color: 'rgba(255, 255, 255, 0.9)'}}
                  onMouseOver={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.7)'}
                  onMouseOut={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.9)'}
                >
                  Features
                </Link>
                <Link
                  href="/contact"
                  className="font-medium transition-colors duration-200 hover:opacity-80"
                  style={{color: 'rgba(255, 255, 255, 0.9)'}}
                  onMouseOver={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.7)'}
                  onMouseOut={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.9)'}
                >
                  Kontakt
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <button
                  className="p-2 rounded-lg"
                  style={{backgroundColor: 'rgba(255, 255, 255, 0.1)'}}
                  aria-label="Menu"
                >
                  <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                    <div className="w-6 h-0.5 bg-white"></div>
                    <div className="w-6 h-0.5 bg-white"></div>
                    <div className="w-6 h-0.5 bg-white"></div>
                  </div>
                </button>
              </div>
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>

        {/* Footer - Apple Style mit CI-Hintergrund */}
        <footer className="border-t border-gray-200 dark:border-gray-800" style={{backgroundColor: '#F8F9FA'}}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Company Info */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{backgroundColor: '#C99412'}}>
                    <FileText className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    markdown2pdf.io
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  Der beste kostenlose Markdown-zu-PDF Konverter. Sicherheit und Datenschutz stehen bei uns an erster Stelle - Ihre Daten bleiben immer bei Ihnen.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Quick Links
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      Free Converter
                    </Link>
                  </li>
                  <li>
                    <Link href="/how-it-works" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      How It Works
                    </Link>
                  </li>
                  <li>
                    <Link href="/examples" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      Live Examples
                    </Link>
                  </li>
                  <li>
                    <Link href="/compare" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      Compare Tools
                    </Link>
                  </li>
                  <li>
                    <Link href="/help" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      Help & FAQ
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Top Blog Articles */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Top Guides
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/blog/markdown-zu-pdf-konvertieren-ultimativer-guide-2024" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      Der ultimative Guide 2024
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/kostenloser-online-markdown-zu-pdf-converter-anleitung" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      Kostenloser Converter Guide
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/pdf-aus-markdown-erstellen-10-beste-tools-methoden-vergleich" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      10 beste Tools Vergleich
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/profi-tipps-perfekte-pdf-dokumente" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      15 Profi-Tipps für PDFs
                    </Link>
                  </li>
                </ul>
              </div>

              {/* More Resources */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Weitere Ressourcen
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/blog/github-flavored-markdown-guide" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      GitHub Markdown Guide
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/dokumentation-best-practices-entwickler" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      Dokumentation Best Practices
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/markdown-guide-basics-bis-advanced" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      Markdown Basics bis Advanced
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Legal */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Legal
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/privacy" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link href="/imprint" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      Impressum
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="transition-colors" style={{color: '#718096'}} onMouseOver={(e) => e.target.style.color = '#193559'} onMouseOut={(e) => e.target.style.color = '#718096'}>
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
              <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>© 2024 markdown2pdf.io</span>
                </div>
                
                <div className="flex items-center space-x-6">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Free Forever • No Registration • Secure
                  </span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Layout;