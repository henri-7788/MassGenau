import React from 'react';
import Layout from '../components/Layout';
import { FileText, AlertTriangle, Scale, CheckCircle } from 'lucide-react';

export default function Terms() {
  return (
    <Layout 
      title="Nutzungsbedingungen - markdown2pdf.io"
      description="Nutzungsbedingungen für markdown2pdf.io. Lesen Sie die Geschäftsbedingungen für die Nutzung unseres kostenlosen Markdown zu PDF Konverters."
    >
      {/* Header Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{backgroundColor: '#F8F9FA'}}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Scale className="w-8 h-8" style={{color: '#193559'}} />
            </div>
            <h1 className="text-4xl font-bold mb-4" style={{color: '#2D3748'}}>
              Nutzungsbedingungen
            </h1>
            <p className="text-xl" style={{color: '#718096'}}>
              Allgemeine Geschäftsbedingungen für die Nutzung von markdown2pdf.io
            </p>
          </div>

          {/* Terms Content */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="space-y-8">
              
              {/* Überblick */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <CheckCircle className="w-6 h-6" style={{color: '#C99412'}} />
                  <h2 className="text-2xl font-semibold" style={{color: '#2D3748'}}>
                    Überblick
                  </h2>
                </div>
                <div className="bg-primary-50 rounded-xl p-6 mb-6" style={{backgroundColor: '#f4f7fa'}}>
                  <p style={{color: '#2D3748'}} className="font-medium mb-3">
                    Willkommen bei markdown2pdf.io!
                  </p>
                  <p style={{color: '#718096'}}>
                    Mit der Nutzung unserer Website stimmen Sie diesen Nutzungsbedingungen zu. 
                    Unser Service ist kostenlos und darauf ausgelegt, Ihnen das bestmögliche Erlebnis 
                    beim Konvertieren von Markdown-Dateien zu PDF zu bieten.
                  </p>
                </div>
              </div>

              {/* Geltungsbereich */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  1. Geltungsbereich und Anwendbarkeit
                </h2>
                <p style={{color: '#718096'}} className="mb-4">
                  Diese Nutzungsbedingungen gelten für alle Besucher und Nutzer der Website markdown2pdf.io 
                  und der damit verbundenen Services. Durch die Nutzung der Website erklären Sie sich mit 
                  diesen Bedingungen einverstanden.
                </p>
                
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full mt-2" style={{backgroundColor: '#C99412'}}></div>
                    <p style={{color: '#718096'}} className="text-sm">
                      Die Bedingungen gelten für alle Funktionen der Website
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full mt-2" style={{backgroundColor: '#C99412'}}></div>
                    <p style={{color: '#718096'}} className="text-sm">
                      Änderungen werden mit angemessener Vorankündigung kommuniziert
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full mt-2" style={{backgroundColor: '#C99412'}}></div>
                    <p style={{color: '#718096'}} className="text-sm">
                      Die fortgesetzte Nutzung gilt als Zustimmung zu aktualisierten Bedingungen
                    </p>
                  </div>
                </div>
              </div>

              {/* Leistungsbeschreibung */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <div className="flex items-center space-x-2 mb-4">
                  <FileText className="w-6 h-6" style={{color: '#C99412'}} />
                  <h2 className="text-2xl font-semibold" style={{color: '#2D3748'}}>
                    2. Leistungsbeschreibung
                  </h2>
                </div>
                
                <p style={{color: '#718096'}} className="mb-4">
                  markdown2pdf.io bietet einen kostenlosen Online-Service zur Konvertierung von 
                  Markdown-Dateien in PDF-Format. Alle Funktionen im Überblick:
                </p>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-gray-50 rounded-xl p-6" style={{backgroundColor: '#F8F9FA'}}>
                    <h3 className="font-semibold mb-3" style={{color: '#2D3748'}}>Inkludierte Features:</h3>
                    <ul className="space-y-2" style={{color: '#718096'}}>
                      <li>• Markdown zu PDF Konvertierung</li>
                      <li>• GitHub-Flavored Markdown Support</li>
                      <li>• Verschiedene PDF-Templates</li>
                      <li>• Live-Vorschau im Editor</li>
                      <li>• Drag & Drop Datei-Upload</li>
                      <li>• Syntax-Highlighting</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6" style={{backgroundColor: '#F8F9FA'}}>
                    <h3 className="font-semibold mb-3" style={{color: '#2D3748'}}>Besondere Eigenschaften:</h3>
                    <ul className="space-y-2" style={{color: '#718096'}}>
                      <li>• 100% Browser-basiert</li>
                      <li>• Keine Server-Speicherung</li>
                      <li>• Keine Registrierung erforderlich</li>
                      <li>• Mobil-optimiert</li>
                      <li>• Open Source Bibliotheken</li>
                      <li>• DSGVO-konform</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Nutzungsrechte */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  3. Nutzungsrechte und -pflichten
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>3.1 Erlaubte Nutzung</h3>
                    <p style={{color: '#718096'}} className="mb-3">
                      Sie dürfen markdown2pdf.io für folgende Zwecke nutzen:
                    </p>
                    <ul className="list-disc list-inside space-y-1" style={{color: '#718096'}}>
                      <li>Konvertierung eigener Markdown-Dateien</li>
                      <li>Kommerzielle und private Nutzung</li>
                      <li>Integration in Workflows und Dokumentationsprozesse</li>
                      <li>Bildung und Forschung</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>3.2 Untersagte Nutzung</h3>
                    <div className="bg-red-50 rounded-xl p-6" style={{backgroundColor: '#fef2f2'}}>
                      <div className="flex items-center space-x-2 mb-3">
                        <AlertTriangle className="w-5 h-5" style={{color: '#DC2626'}} />
                        <p className="font-semibold" style={{color: '#991b1b'}}>Folgende Aktivitäten sind untersagt:</p>
                      </div>
                      <ul className="space-y-2" style={{color: '#991b1b'}}>
                        <li>• Überlastung der Server durch automatisierte Anfragen</li>
                        <li>• Reverse Engineering des Codes</li>
                        <li>• Umgehung von Sicherheitsmaßnahmen</li>
                        <li>• Hochladen von Malware oder schädlichen Inhalten</li>
                        <li>• Verletzung von Urheberrechten Dritter</li>
                        <li>• Kommerzielle Weiterverteilung des Services</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verfügbarkeit */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  4. Verfügbarkeit und Wartung
                </h2>
                <p style={{color: '#718096'}} className="mb-4">
                  Wir bemühen uns um eine hohe Verfügbarkeit des Services, können jedoch keine 
                  100%ige Verfügbarkeit garantieren.
                </p>
                
                <div className="bg-yellow-50 rounded-xl p-6" style={{backgroundColor: '#fffbeb'}}>
                  <h4 className="font-semibold mb-2" style={{color: '#92400e'}}>Wartungsfenster und Ausfälle:</h4>
                  <ul className="space-y-1" style={{color: '#92400e'}}>
                    <li>• Geplante Wartungen werden vorab angekündigt</li>
                    <li>• Notfallwartungen können ohne Vorankündigung stattfinden</li>
                    <li>• Wir streben eine Verfügbarkeit von 99% an</li>
                    <li>• Updates erfolgen in der Regel außerhalb der Hauptnutzungszeiten</li>
                  </ul>
                </div>
              </div>

              {/* Haftungsausschluss */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  5. Haftungsausschluss
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>5.1 Gewährleistung</h3>
                    <p style={{color: '#718096'}}>
                      Der Service wird &quot;wie besehen&quot; bereitgestellt. Wir übernehmen keine Gewähr für 
                      die Vollständigkeit, Richtigkeit oder Aktualität der konvertierten Dateien.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>5.2 Haftungsbegrenzung</h3>
                    <p style={{color: '#718096'}}>
                      Unsere Haftung ist auf Vorsatz und grobe Fahrlässigkeit beschränkt. 
                      Für mittelbare Schäden, Datenverlust oder entgangene Gewinne haften wir nicht.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>5.3 Datensicherung</h3>
                    <p style={{color: '#718096'}}>
                      Da Ihre Dateien nicht auf unseren Servern gespeichert werden, sind Sie selbst 
                      für die Sicherung Ihrer Originaldateien verantwortlich.
                    </p>
                  </div>
                </div>
              </div>

              {/* Änderungen */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  6. Änderungen der Nutzungsbedingungen
                </h2>
                <p style={{color: '#718096'}} className="mb-4">
                  Wir behalten uns vor, diese Nutzungsbedingungen bei Bedarf zu ändern. 
                  Wesentliche Änderungen werden mindestens 30 Tage im Voraus per E-Mail 
                  oder über die Website kommuniziert.
                </p>
                <p style={{color: '#718096'}}>
                  Bei Widerspruch gegen geänderte Bedingungen können Sie die Nutzung einstellen. 
                  Die fortgesetzte Nutzung nach Inkrafttreten der Änderungen gilt als Zustimmung.
                </p>
              </div>

              {/* Schlussbestimmungen */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  7. Schlussbestimmungen
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>Anwendbares Recht</h3>
                    <p style={{color: '#718096'}}>
                      Es gilt deutsches Recht unter Ausschluss des UN-Kaufrechts.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>Gerichtsstand</h3>
                    <p style={{color: '#718096'}}>
                      Gerichtsstand für alle Streitigkeiten ist [Ihr Gerichtsstand], Deutschland.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>Salvatorische Klausel</h3>
                    <p style={{color: '#718096'}}>
                      Sollten einzelne Bestimmungen unwirksam sein, bleibt die Gültigkeit 
                      der übrigen Bedingungen unberührt.
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t" style={{borderColor: '#E5E7EB'}}>
                  <p className="text-sm" style={{color: '#718096'}}>
                    <strong>Letzte Aktualisierung:</strong> {new Date().toLocaleDateString('de-DE')}
                  </p>
                  <p className="text-sm mt-2" style={{color: '#718096'}}>
                    Bei Fragen zu diesen Nutzungsbedingungen kontaktieren Sie uns unter: 
                    <span className="font-medium">legal@markdown2pdf.io</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}