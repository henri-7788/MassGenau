import React from 'react';
import Layout from '../components/Layout';
import { Shield, Eye, Lock, Server, Cookie, UserCheck } from 'lucide-react';

export default function Privacy() {
  return (
    <Layout 
      title="Datenschutzerklärung - markdown2pdf.io"
      description="Datenschutzerklärung für markdown2pdf.io. Erfahren Sie, wie wir Ihre Daten schützen und verarbeiten. DSGVO-konform und transparent."
    >
      {/* Header Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{backgroundColor: '#F8F9FA'}}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Shield className="w-8 h-8" style={{color: '#193559'}} />
            </div>
            <h1 className="text-4xl font-bold mb-4" style={{color: '#2D3748'}}>
              Datenschutzerklärung
            </h1>
            <p className="text-xl" style={{color: '#718096'}}>
              Transparenz und Schutz Ihrer persönlichen Daten gemäß DSGVO
            </p>
          </div>

          {/* Privacy Content */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="space-y-8">
              
              {/* Grundsätze */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <UserCheck className="w-6 h-6" style={{color: '#C99412'}} />
                  <h2 className="text-2xl font-semibold" style={{color: '#2D3748'}}>
                    Unsere Datenschutz-Grundsätze
                  </h2>
                </div>
                <div className="bg-primary-50 rounded-xl p-6 mb-6" style={{backgroundColor: '#f4f7fa'}}>
                  <p style={{color: '#2D3748'}} className="font-medium mb-3">
                    Bei markdown2pdf.io steht der Schutz Ihrer Privatsphäre an erster Stelle:
                  </p>
                  <ul className="space-y-2" style={{color: '#718096'}}>
                    <li>• Ihre Markdown-Dateien werden niemals auf unseren Servern gespeichert</li>
                    <li>• Die PDF-Konvertierung erfolgt vollständig in Ihrem Browser</li>
                    <li>• Wir sammeln nur notwendige technische Daten für den Betrieb der Website</li>
                    <li>• Keine Weitergabe von Daten an Dritte ohne Ihre ausdrückliche Einwilligung</li>
                  </ul>
                </div>
              </div>

              {/* Verantwortlicher */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  1. Verantwortlicher für die Datenverarbeitung
                </h2>
                <p style={{color: '#718096'}} className="mb-4">
                  Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:
                </p>
                <div className="bg-gray-50 rounded-xl p-6" style={{backgroundColor: '#F8F9FA'}}>
                  <p style={{color: '#2D3748'}}>markdown2pdf.io</p>
                  <p style={{color: '#718096'}}>Hannah-Arendt-Straße 40</p>
                  <p style={{color: '#718096'}}>60438 Frankfurt am Main</p>
                  <p style={{color: '#718096'}}>Deutschland</p>
                  <p style={{color: '#718096'}}>E-Mail: info@markdown2pdf.io</p>
                </div>
              </div>

              {/* Datenverarbeitung */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <div className="flex items-center space-x-2 mb-4">
                  <Server className="w-6 h-6" style={{color: '#C99412'}} />
                  <h2 className="text-2xl font-semibold" style={{color: '#2D3748'}}>
                    2. Art und Umfang der Datenverarbeitung
                  </h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>2.1 Automatisch erfasste Daten</h3>
                    <p style={{color: '#718096'}} className="mb-3">
                      Beim Besuch unserer Website werden automatisch folgende technische Daten erfasst:
                    </p>
                    <ul className="list-disc list-inside space-y-1" style={{color: '#718096'}}>
                      <li>IP-Adresse (anonymisiert nach 24 Stunden)</li>
                      <li>Datum und Uhrzeit des Zugriffs</li>
                      <li>Aufgerufene Seiten und verwendete Funktionen</li>
                      <li>Browser-Typ und Version</li>
                      <li>Betriebssystem</li>
                      <li>Referrer URL (zuvor besuchte Seite)</li>
                    </ul>
                    <p style={{color: '#718096'}} className="mt-3 text-sm">
                      <strong>Rechtsgrundlage:</strong> Berechtigte Interessen (Art. 6 Abs. 1 lit. f DSGVO) 
                      zur Gewährleistung der Funktionalität und Sicherheit der Website.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>2.2 Markdown-Dateien und PDF-Konvertierung</h3>
                    <div className="bg-green-50 rounded-xl p-6" style={{backgroundColor: '#f0fdf4'}}>
                      <div className="flex items-center space-x-2 mb-3">
                        <Lock className="w-5 h-5" style={{color: '#10B981'}} />
                        <p className="font-semibold" style={{color: '#065f46'}}>100% lokale Verarbeitung</p>
                      </div>
                      <p style={{color: '#064e3b'}} className="text-sm">
                        Ihre Markdown-Dateien und die daraus generierten PDFs werden ausschließlich in Ihrem Browser verarbeitet. 
                        Keine Datei wird jemals an unsere Server übertragen oder dort gespeichert. Die Konvertierung erfolgt 
                        vollständig client-seitig mit JavaScript-Bibliotheken.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cookies */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <div className="flex items-center space-x-2 mb-4">
                  <Cookie className="w-6 h-6" style={{color: '#C99412'}} />
                  <h2 className="text-2xl font-semibold" style={{color: '#2D3748'}}>
                    3. Cookies und lokale Speicherung
                  </h2>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>3.1 Technisch notwendige Cookies</h3>
                    <p style={{color: '#718096'}} className="mb-3">
                      Wir verwenden nur technisch notwendige Cookies und lokale Speicherung für:
                    </p>
                    <ul className="list-disc list-inside space-y-1" style={{color: '#718096'}}>
                      <li>Speicherung Ihrer Editor-Einstellungen (Theme, Schriftgröße)</li>
                      <li>Temporäre Zwischenspeicherung Ihres Markdown-Texts im Browser</li>
                      <li>Session-Verwaltung für unterbrechungsfreies Arbeiten</li>
                    </ul>
                    <p style={{color: '#718096'}} className="mt-3 text-sm">
                      Diese Daten werden nur lokal in Ihrem Browser gespeichert und niemals an uns übertragen.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>3.2 Google AdSense (geplant)</h3>
                    <p style={{color: '#718096'}} className="text-sm">
                      Für die geplante Integration von Google AdSense werden entsprechende Cookies gesetzt. 
                      Sie werden über die Cookie-Verwendung vor der Implementierung informiert und können 
                      Ihre Einwilligung verwalten.
                    </p>
                  </div>
                </div>
              </div>

              {/* Rechte der Nutzer */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <div className="flex items-center space-x-2 mb-4">
                  <Eye className="w-6 h-6" style={{color: '#C99412'}} />
                  <h2 className="text-2xl font-semibold" style={{color: '#2D3748'}}>
                    4. Ihre Rechte
                  </h2>
                </div>
                
                <p style={{color: '#718096'}} className="mb-4">
                  Sie haben folgende Rechte bezüglich Ihrer personenbezogenen Daten:
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold" style={{color: '#2D3748'}}>Auskunftsrecht (Art. 15 DSGVO)</h4>
                      <p style={{color: '#718096'}} className="text-sm">Recht auf Auskunft über verarbeitete Daten</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold" style={{color: '#2D3748'}}>Berichtigungsrecht (Art. 16 DSGVO)</h4>
                      <p style={{color: '#718096'}} className="text-sm">Recht auf Korrektur falscher Daten</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold" style={{color: '#2D3748'}}>Löschungsrecht (Art. 17 DSGVO)</h4>
                      <p style={{color: '#718096'}} className="text-sm">Recht auf Löschung Ihrer Daten</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold" style={{color: '#2D3748'}}>Einschränkungsrecht (Art. 18 DSGVO)</h4>
                      <p style={{color: '#718096'}} className="text-sm">Recht auf Einschränkung der Verarbeitung</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold" style={{color: '#2D3748'}}>Widerspruchsrecht (Art. 21 DSGVO)</h4>
                      <p style={{color: '#718096'}} className="text-sm">Recht auf Widerspruch gegen Verarbeitung</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold" style={{color: '#2D3748'}}>Beschwerderecht</h4>
                      <p style={{color: '#718096'}} className="text-sm">Recht auf Beschwerde bei Aufsichtsbehörde</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 bg-yellow-50 rounded-xl p-6" style={{backgroundColor: '#fffbeb'}}>
                  <p style={{color: '#92400e'}} className="font-medium">Kontakt für Datenschutzanfragen:</p>
                  <p style={{color: '#92400e'}}>E-Mail: info@markdown2pdf.io</p>
                  <p style={{color: '#92400e'}} className="text-sm mt-2">
                    Wir bearbeiten Ihre Anfrage innerhalb von 30 Tagen nach Eingang.
                  </p>
                </div>
              </div>

              {/* Datensicherheit */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  5. Datensicherheit
                </h2>
                <p style={{color: '#718096'}} className="mb-4">
                  Wir verwenden angemessene technische und organisatorische Maßnahmen zum Schutz Ihrer Daten:
                </p>
                <ul className="list-disc list-inside space-y-2" style={{color: '#718096'}}>
                  <li>SSL/TLS-Verschlüsselung für alle Datenübertragungen</li>
                  <li>Regelmäßige Sicherheitsupdates und Monitoring</li>
                  <li>Keine dauerhafte Speicherung von Nutzerdateien</li>
                  <li>Anonymisierung von IP-Adressen</li>
                  <li>Sichere Server-Infrastruktur in Deutschland</li>
                </ul>
              </div>

              {/* Änderungen */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  6. Änderungen der Datenschutzerklärung
                </h2>
                <p style={{color: '#718096'}}>
                  Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf zu aktualisieren. 
                  Die jeweils aktuelle Version finden Sie immer auf dieser Seite. 
                  Bei wesentlichen Änderungen informieren wir Sie über unsere Website.
                </p>
                <p className="text-sm mt-4" style={{color: '#718096'}}>
                  <strong>Stand:</strong> {new Date().toLocaleDateString('de-DE')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}