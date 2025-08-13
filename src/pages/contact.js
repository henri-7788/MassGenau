import React from 'react';
import Layout from '../components/Layout';
import Link from 'next/link';
import { Mail, MessageSquare, HelpCircle, Send, AlertCircle } from 'lucide-react';

export default function Contact() {
  return (
    <Layout 
      title="Kontakt - markdown2pdf.io"
      description="Kontaktieren Sie markdown2pdf.io bei Fragen oder Feedback zu unserem kostenlosen Markdown zu PDF Converter."
    >
      {/* Header Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{backgroundColor: '#F8F9FA'}}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <MessageSquare className="w-8 h-8" style={{color: '#193559'}} />
            </div>
            <h1 className="text-4xl font-bold mb-4" style={{color: '#2D3748'}}>
              Kontakt
            </h1>
            <p className="text-xl" style={{color: '#718096'}}>
              Fragen, Feedback oder Probleme? Wir helfen gerne weiter.
            </p>
          </div>

          {/* Contact Content */}
          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Contact Information */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-semibold mb-6" style={{color: '#2D3748'}}>
                Kontakt-Möglichkeiten
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{backgroundColor: '#193559'}}>
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1" style={{color: '#2D3748'}}>E-Mail</h3>
                    <p style={{color: '#718096'}} className="mb-2">
                      Für alle Anfragen verwenden Sie bitte:
                    </p>
                    <p style={{color: '#C99412'}} className="font-medium text-lg">info@markdown2pdf.io</p>
                  </div>
                </div>

                <div className="bg-amber-50 rounded-xl p-4" style={{backgroundColor: '#fffbeb'}}>
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="w-5 h-5 mt-0.5" style={{color: '#d97706'}} />
                    <div>
                      <h4 className="font-semibold mb-2" style={{color: '#92400e'}}>Hinweis zu Antwortzeiten</h4>
                      <p className="text-sm" style={{color: '#92400e'}}>
                        markdown2pdf.io ist ein automatisiertes Tool. Wir bearbeiten E-Mails, wenn möglich, 
                        können aber keine garantierten Antwortzeiten versprechen. Bei technischen Problemen 
                        prüfen Sie bitte zuerst unsere <Link href="/help" className="underline font-medium">FAQ & Hilfe-Seite</Link>.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ Quick Links */}
              <div className="mt-8 pt-8 border-t" style={{borderColor: '#E5E7EB'}}>
                <h3 className="font-semibold mb-4 flex items-center" style={{color: '#2D3748'}}>
                  <HelpCircle className="w-5 h-5 mr-2" />
                  Zuerst in der Hilfe schauen
                </h3>
                <p style={{color: '#718096'}} className="mb-4">
                  Die meisten Fragen werden in unserer Hilfe-Sektion beantwortet:
                </p>
                <div className="space-y-2">
                  <Link href="/help#formats" className="block text-sm hover:underline" style={{color: '#C99412'}}>
                    • Welche Markdown-Formate werden unterstützt?
                  </Link>
                  <Link href="/help#size" className="block text-sm hover:underline" style={{color: '#C99412'}}>
                    • Gibt es eine maximale Dateigröße?
                  </Link>
                  <Link href="/help#privacy" className="block text-sm hover:underline" style={{color: '#C99412'}}>
                    • Wie sicher sind meine Daten?
                  </Link>
                  <Link href="/help#troubleshooting" className="block text-sm hover:underline" style={{color: '#C99412'}}>
                    • Häufige Probleme und Lösungen
                  </Link>
                </div>
                
                <div className="mt-4">
                  <Link 
                    href="/help" 
                    className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors border-2" 
                    style={{color: '#C99412', borderColor: '#C99412'}}
                  >
                    Zur kompletten Hilfe-Seite
                  </Link>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-semibold mb-6" style={{color: '#2D3748'}}>
                Nachricht senden
              </h2>
              
              <form className="space-y-6" action="mailto:info@markdown2pdf.io" method="post" encType="text/plain">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{color: '#2D3748'}}>
                    Ihr Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 transition-all"
                    style={{borderColor: '#E5E7EB', '--tw-ring-color': '#193559'}}
                    placeholder="Ihr Name (optional)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{color: '#2D3748'}}>
                    E-Mail-Adresse *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 transition-all"
                    style={{borderColor: '#E5E7EB', '--tw-ring-color': '#193559'}}
                    placeholder="ihre.email@beispiel.de"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{color: '#2D3748'}}>
                    Betreff *
                  </label>
                  <select
                    name="subject"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 transition-all"
                    style={{borderColor: '#E5E7EB', '--tw-ring-color': '#193559'}}
                  >
                    <option value="">Bitte wählen Sie einen Betreff</option>
                    <option value="Bug-Report">Bug-Report / Problem mit dem Tool</option>
                    <option value="Feature-Anfrage">Feature-Anfrage / Verbesserungsvorschlag</option>
                    <option value="Feedback">Allgemeines Feedback</option>
                    <option value="Geschäftsanfrage">Geschäftsanfrage</option>
                    <option value="Sonstiges">Sonstiges</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{color: '#2D3748'}}>
                    Nachricht *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 transition-all resize-none"
                    style={{borderColor: '#E5E7EB', '--tw-ring-color': '#193559'}}
                    placeholder="Beschreiben Sie Ihr Anliegen. Bei technischen Problemen geben Sie bitte möglichst detaillierte Informationen an (Browser, Betriebssystem, Fehlermeldung, etc.)"
                  ></textarea>
                </div>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="privacy"
                    required
                    className="mt-1 rounded border-gray-300"
                    style={{accentColor: '#193559'}}
                  />
                  <label htmlFor="privacy" className="text-sm" style={{color: '#718096'}}>
                    Ich habe die{' '}
                    <Link href="/privacy" className="underline" style={{color: '#C99412'}}>
                      Datenschutzerklärung
                    </Link>{' '}
                    gelesen und stimme der Verarbeitung meiner Daten zu. *
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 px-6 py-4 rounded-xl font-medium text-white transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95"
                  style={{backgroundColor: '#C99412'}}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#b8830e'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#C99412'}
                >
                  <Send className="w-5 h-5" />
                  <span>Nachricht senden</span>
                </button>
              </form>

              <div className="mt-6 p-4 rounded-xl" style={{backgroundColor: '#f0f7ff'}}>
                <p className="text-sm" style={{color: '#1e40af'}}>
                  <strong>Alternative:</strong> Sie können uns auch direkt eine E-Mail an{' '}
                  <a href="mailto:info@markdown2pdf.io" className="underline font-medium">
                    info@markdown2pdf.io
                  </a>{' '}
                  schreiben.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}