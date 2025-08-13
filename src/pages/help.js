import React from 'react';
import Layout from '../components/Layout';
import Link from 'next/link';
import { HelpCircle, Play, FileText, Download, Settings, Zap, Shield, Clock } from 'lucide-react';

export default function Help() {
  return (
    <Layout 
      title="Hilfe & Anleitung - markdown2pdf.io"
      description="Schritt-für-Schritt Anleitung für markdown2pdf.io. Lernen Sie, wie Sie Markdown-Dateien in professionelle PDFs konvertieren. Mit Screenshots und Tipps."
    >
      {/* Header Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{backgroundColor: '#F8F9FA'}}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <HelpCircle className="w-8 h-8" style={{color: '#193559'}} />
            </div>
            <h1 className="text-4xl font-bold mb-4" style={{color: '#2D3748'}}>
              Hilfe & Anleitung
            </h1>
            <p className="text-xl max-w-3xl mx-auto" style={{color: '#718096'}}>
              Lernen Sie Schritt für Schritt, wie Sie mit markdown2pdf.io professionelle 
              PDF-Dokumente aus Ihren Markdown-Dateien erstellen.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Start Guide */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center space-x-2 mb-8">
            <Play className="w-6 h-6" style={{color: '#C99412'}} />
            <h2 className="text-3xl font-bold" style={{color: '#2D3748'}}>
              Schnellstart-Anleitung
            </h2>
          </div>

          <div className="grid lg:grid-cols-4 gap-8 mb-16">
            {/* Step 1 */}
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{backgroundColor: '#f4f7fa'}}>
                <FileText className="w-8 h-8" style={{color: '#193559'}} />
              </div>
              <div className="w-8 h-8 mx-auto mb-4 rounded-full flex items-center justify-center text-white font-bold" style={{backgroundColor: '#C99412'}}>
                1
              </div>
              <h3 className="font-semibold mb-3" style={{color: '#2D3748'}}>
                Markdown eingeben
              </h3>
              <p style={{color: '#718096'}} className="text-sm">
                Schreiben oder kopieren Sie Ihr Markdown in den Editor. 
                Unterstützt GitHub-Flavored Markdown.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{backgroundColor: '#f4f7fa'}}>
                <Settings className="w-8 h-8" style={{color: '#193559'}} />
              </div>
              <div className="w-8 h-8 mx-auto mb-4 rounded-full flex items-center justify-center text-white font-bold" style={{backgroundColor: '#C99412'}}>
                2
              </div>
              <h3 className="font-semibold mb-3" style={{color: '#2D3748'}}>
                Template wählen
              </h3>
              <p style={{color: '#718096'}} className="text-sm">
                Wählen Sie aus verschiedenen professionellen 
                PDF-Templates für Ihr Dokument.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{backgroundColor: '#f4f7fa'}}>
                <Zap className="w-8 h-8" style={{color: '#193559'}} />
              </div>
              <div className="w-8 h-8 mx-auto mb-4 rounded-full flex items-center justify-center text-white font-bold" style={{backgroundColor: '#C99412'}}>
                3
              </div>
              <h3 className="font-semibold mb-3" style={{color: '#2D3748'}}>
                Live-Vorschau
              </h3>
              <p style={{color: '#718096'}} className="text-sm">
                Sehen Sie in Echtzeit, wie Ihr PDF aussehen wird. 
                Alle Änderungen werden sofort angezeigt.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{backgroundColor: '#f4f7fa'}}>
                <Download className="w-8 h-8" style={{color: '#193559'}} />
              </div>
              <div className="w-8 h-8 mx-auto mb-4 rounded-full flex items-center justify-center text-white font-bold" style={{backgroundColor: '#C99412'}}>
                4
              </div>
              <h3 className="font-semibold mb-3" style={{color: '#2D3748'}}>
                PDF herunterladen
              </h3>
              <p style={{color: '#718096'}} className="text-sm">
                Klicken Sie auf &quot;Download PDF&quot; und erhalten Sie 
                Ihr professionelles Dokument sofort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Guide */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{backgroundColor: '#F8F9FA'}}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center" style={{color: '#2D3748'}}>
            Detaillierte Schritt-für-Schritt Anleitung
          </h2>

          <div className="space-y-8">
            {/* Step 1 Detailed */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl" style={{backgroundColor: '#C99412'}}>
                  1
                </div>
                <h3 className="text-2xl font-semibold" style={{color: '#2D3748'}}>
                  Markdown-Text eingeben oder hochladen
                </h3>
              </div>

              <div className="mb-6" style={{color: '#718096'}}>
                <p className="mb-4">
                  Sie haben verschiedene Möglichkeiten, Ihr Markdown in den Editor zu bekommen:
                </p>
                <ul className="space-y-2 ml-6">
                  <li><strong>Direkt tippen:</strong> Schreiben Sie Ihr Markdown direkt in den Editor</li>
                  <li><strong>Copy & Paste:</strong> Kopieren Sie existierenden Markdown-Text hinein</li>
                  <li><strong>Drag & Drop:</strong> Ziehen Sie eine .md-Datei auf den Editor</li>
                  <li><strong>Datei hochladen:</strong> Klicken Sie auf &quot;Datei auswählen&quot; und wählen Sie eine .md-Datei</li>
                </ul>
              </div>

              <div className="bg-primary-50 rounded-xl p-6" style={{backgroundColor: '#f4f7fa'}}>
                <h4 className="font-semibold mb-3" style={{color: '#2D3748'}}>
                  Unterstützte Markdown-Features:
                </h4>
                <div className="grid md:grid-cols-2 gap-4" style={{color: '#718096'}}>
                  <div>
                    <ul className="space-y-1">
                      <li>• Überschriften (H1-H6)</li>
                      <li>• **Fett** und *Kursiv*</li>
                      <li>• Listen (geordnet/ungeordnet)</li>
                      <li>• Links und Bilder</li>
                    </ul>
                  </div>
                  <div>
                    <ul className="space-y-1">
                      <li>• Code-Blöcke mit Syntax-Highlighting</li>
                      <li>• Tabellen</li>
                      <li>• Blockquotes</li>
                      <li>• Task Lists (GitHub-Style)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 Detailed */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl" style={{backgroundColor: '#C99412'}}>
                  2
                </div>
                <h3 className="text-2xl font-semibold" style={{color: '#2D3748'}}>
                  PDF-Template auswählen
                </h3>
              </div>

              <p className="mb-6" style={{color: '#718096'}}>
                Wählen Sie aus verschiedenen professionell gestalteten Templates, 
                die für verschiedene Anwendungsfälle optimiert sind:
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="border rounded-xl p-4" style={{borderColor: '#E5E7EB'}}>
                  <h4 className="font-semibold mb-2" style={{color: '#2D3748'}}>Standard</h4>
                  <p className="text-sm mb-3" style={{color: '#718096'}}>
                    Klassisches Design für allgemeine Dokumente
                  </p>
                  <ul className="text-xs space-y-1" style={{color: '#718096'}}>
                    <li>• Saubere Typografie</li>
                    <li>• Gute Lesbarkeit</li>
                    <li>• Universell einsetzbar</li>
                  </ul>
                </div>

                <div className="border rounded-xl p-4" style={{borderColor: '#E5E7EB'}}>
                  <h4 className="font-semibold mb-2" style={{color: '#2D3748'}}>Business</h4>
                  <p className="text-sm mb-3" style={{color: '#718096'}}>
                    Professionell für geschäftliche Dokumente
                  </p>
                  <ul className="text-xs space-y-1" style={{color: '#718096'}}>
                    <li>• Corporate Design</li>
                    <li>• Strukturierte Layouts</li>
                    <li>• Ideal für Reports</li>
                  </ul>
                </div>

                <div className="border rounded-xl p-4" style={{borderColor: '#E5E7EB'}}>
                  <h4 className="font-semibold mb-2" style={{color: '#2D3748'}}>Technical</h4>
                  <p className="text-sm mb-3" style={{color: '#718096'}}>
                    Optimiert für technische Dokumentation
                  </p>
                  <ul className="text-xs space-y-1" style={{color: '#718096'}}>
                    <li>• Code-freundlich</li>
                    <li>• Erweiterte Formatierung</li>
                    <li>• Syntax-Highlighting</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 3 Detailed */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl" style={{backgroundColor: '#C99412'}}>
                  3
                </div>
                <h3 className="text-2xl font-semibold" style={{color: '#2D3748'}}>
                  Live-Vorschau nutzen
                </h3>
              </div>

              <p className="mb-6" style={{color: '#718096'}}>
                Unsere Live-Vorschau zeigt Ihnen in Echtzeit, wie Ihr PDF aussehen wird. 
                Alle Änderungen werden sofort sichtbar:
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold" style={{color: '#2D3748'}}>Vorschau-Features:</h4>
                  <ul className="space-y-2" style={{color: '#718096'}}>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#10B981'}}></div>
                      <span>Sofortige Aktualisierung beim Tippen</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#10B981'}}></div>
                      <span>Originalgetreue PDF-Darstellung</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#10B981'}}></div>
                      <span>Zoom-Funktionen für Details</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#10B981'}}></div>
                      <span>Seiten-Navigation</span>
                    </li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold" style={{color: '#2D3748'}}>Anpassungen:</h4>
                  <ul className="space-y-2" style={{color: '#718096'}}>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#C99412'}}></div>
                      <span>Schriftgröße anpassen</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#C99412'}}></div>
                      <span>Seitenränder einstellen</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#C99412'}}></div>
                      <span>Zeilenhöhe optimieren</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#C99412'}}></div>
                      <span>Farbschema ändern</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 4 Detailed */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl" style={{backgroundColor: '#C99412'}}>
                  4
                </div>
                <h3 className="text-2xl font-semibold" style={{color: '#2D3748'}}>
                  PDF generieren und herunterladen
                </h3>
              </div>

              <p className="mb-6" style={{color: '#718096'}}>
                Sobald Sie mit Ihrer Vorschau zufrieden sind, können Sie Ihr PDF generieren:
              </p>

              <div className="space-y-4 mb-6">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{backgroundColor: '#C99412'}}>
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1" style={{color: '#2D3748'}}>Download-Button klicken</h4>
                    <p className="text-sm" style={{color: '#718096'}}>
                      Klicken Sie auf den großen &quot;PDF herunterladen&quot; Button
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{backgroundColor: '#C99412'}}>
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1" style={{color: '#2D3748'}}>Dateiname wählen</h4>
                    <p className="text-sm" style={{color: '#718096'}}>
                      Geben Sie einen aussagekräftigen Namen für Ihr PDF ein
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{backgroundColor: '#C99412'}}>
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1" style={{color: '#2D3748'}}>Download startet</h4>
                    <p className="text-sm" style={{color: '#718096'}}>
                      Das PDF wird automatisch in Ihren Downloads-Ordner gespeichert
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-xl p-6" style={{backgroundColor: '#f0fdf4'}}>
                <div className="flex items-center space-x-2 mb-3">
                  <Shield className="w-5 h-5" style={{color: '#10B981'}} />
                  <h4 className="font-semibold" style={{color: '#065f46'}}>Sicherheitshinweis</h4>
                </div>
                <p className="text-sm" style={{color: '#064e3b'}}>
                  Ihre Markdown-Dateien werden nicht auf unseren Servern gespeichert. 
                  Die komplette Konvertierung erfolgt in Ihrem Browser für maximale Datensicherheit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center" style={{color: '#2D3748'}}>
            Profi-Tipps für bessere Ergebnisse
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="w-12 h-12 mb-4 rounded-xl flex items-center justify-center" style={{backgroundColor: '#f4f7fa'}}>
                <FileText className="w-6 h-6" style={{color: '#193559'}} />
              </div>
              <h3 className="font-semibold mb-3" style={{color: '#2D3748'}}>
                Strukturierte Überschriften
              </h3>
              <p style={{color: '#718096'}} className="text-sm">
                Verwenden Sie eine logische Überschriften-Hierarchie (H1 → H2 → H3) 
                für bessere Lesbarkeit und Navigation in Ihrem PDF.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="w-12 h-12 mb-4 rounded-xl flex items-center justify-center" style={{backgroundColor: '#f4f7fa'}}>
                <Settings className="w-6 h-6" style={{color: '#193559'}} />
              </div>
              <h3 className="font-semibold mb-3" style={{color: '#2D3748'}}>
                Template-Wahl
              </h3>
              <p style={{color: '#718096'}} className="text-sm">
                Wählen Sie das Template basierend auf Ihrem Inhalt: 
                Business für Reports, Technical für Code-Dokumentation, Standard für alles andere.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="w-12 h-12 mb-4 rounded-xl flex items-center justify-center" style={{backgroundColor: '#f4f7fa'}}>
                <Clock className="w-6 h-6" style={{color: '#193559'}} />
              </div>
              <h3 className="font-semibold mb-3" style={{color: '#2D3748'}}>
                Live-Vorschau nutzen
              </h3>
              <p style={{color: '#718096'}} className="text-sm">
                Überprüfen Sie regelmäßig die Vorschau während der Bearbeitung. 
                So sehen Sie sofort, wie Änderungen im finalen PDF aussehen werden.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{backgroundColor: '#F8F9FA'}}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4" style={{color: '#2D3748'}}>
            Bereit zum Starten?
          </h2>
          <p className="text-lg mb-8" style={{color: '#718096'}}>
            Folgen Sie dieser Anleitung und erstellen Sie Ihr erstes professionelles PDF 
            aus Markdown in wenigen Minuten.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" 
               className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-medium text-white transition-all duration-300 shadow-lg hover:shadow-xl"
               style={{backgroundColor: '#C99412'}}>
              Converter jetzt öffnen
            </Link>
            <Link href="/blog" 
               className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-medium border transition-all duration-300"
               style={{borderColor: '#C99412', color: '#C99412'}}>
              Weitere Tutorials lesen
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}