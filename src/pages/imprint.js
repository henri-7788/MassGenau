import React from 'react';
import Layout from '../components/Layout';
import { Building, Mail, Phone, MapPin, Calendar, User } from 'lucide-react';

export default function Imprint() {
  return (
    <Layout 
      title="Impressum - markdown2pdf.io"
      description="Rechtliche Informationen und Kontaktdaten für markdown2pdf.io, dem kostenlosen Online-Markdown zu PDF Konverter."
    >
      {/* Header Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{backgroundColor: '#F8F9FA'}}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Building className="w-8 h-8" style={{color: '#193559'}} />
            </div>
            <h1 className="text-4xl font-bold mb-4" style={{color: '#2D3748'}}>
              Impressum
            </h1>
            <p className="text-xl" style={{color: '#718096'}}>
              Rechtliche Informationen gemäß § 5 TMG
            </p>
          </div>

          {/* Impressum Content */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="space-y-8">
              
              {/* Anbieter-Informationen */}
              <div>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  Angaben gemäß § 5 TMG
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <User className="w-5 h-5 mt-1" style={{color: '#C99412'}} />
                    <div>
                      <h3 className="font-semibold" style={{color: '#2D3748'}}>Verantwortlicher</h3>
                      <p style={{color: '#718096'}}>ALD Beratungs- und Beteiligungsgesellschaft UG (haftungsbeschränkt)</p>
                      <p style={{color: '#718096'}}>Geschäftsführer: Alexander Denck</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 mt-1" style={{color: '#C99412'}} />
                    <div>
                      <h3 className="font-semibold" style={{color: '#2D3748'}}>Adresse</h3>
                      <p style={{color: '#718096'}}>Hannah-Arendt-Straße 40</p>
                      <p style={{color: '#718096'}}>60438 Frankfurt am Main</p>
                      <p style={{color: '#718096'}}>Deutschland</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Kontakt */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  Kontakt
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start space-x-3">
                    <Mail className="w-5 h-5 mt-1" style={{color: '#C99412'}} />
                    <div>
                      <h3 className="font-semibold" style={{color: '#2D3748'}}>E-Mail</h3>
                      <p style={{color: '#718096'}}>info@markdown2pdf.io</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Umsatzsteuer-ID */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  Umsatzsteuer-ID
                </h2>
                <p style={{color: '#718096'}}>
                  Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
                </p>
                <p className="font-mono mt-2" style={{color: '#2D3748'}}>DE455856841</p>
              </div>


             
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  Handelsregiser Eintrag: 
                </h2>
                <p style={{color: '#718096'}}>
                  Eintragung im Handelsregister durch das Amtsgericht Frankfurt am Main:
                </p>
                <p className="font-mono mt-2" style={{color: '#2D3748'}}>HRB 138616</p>
              </div>

              {/* Verantwortlich für Inhalte */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  Verantwortlich für den Inhalt
                </h2>
                <p style={{color: '#718096'}}>
                  Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:
                </p>
                <p className="mt-2" style={{color: '#2D3748'}}>Alexander Denck</p>
                <p style={{color: '#718096'}}>Hannah-Arendt-Straße 40</p>
                <p style={{color: '#718096'}}>60438 Frankfurt am Main</p>
                <p style={{color: '#718096'}}>Deutschland</p>
              </div>

              {/* Haftungsausschluss */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <h2 className="text-2xl font-semibold mb-4" style={{color: '#2D3748'}}>
                  Haftungsausschluss (Disclaimer)
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>Haftung für Inhalte</h3>
                    <p style={{color: '#718096'}} className="text-sm leading-relaxed">
                      Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. 
                      Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht unter der Verpflichtung, übermittelte oder gespeicherte fremde Informationen 
                      zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>Haftung für Links</h3>
                    <p style={{color: '#718096'}} className="text-sm leading-relaxed">
                      Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. 
                      Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten 
                      ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>Urheberrecht</h3>
                    <p style={{color: '#718096'}} className="text-sm leading-relaxed">
                      Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. 
                      Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes 
                      bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
                    </p>
                  </div>
                </div>
              </div>

              {/* Letzte Aktualisierung */}
              <div className="border-t pt-8" style={{borderColor: '#E5E7EB'}}>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" style={{color: '#C99412'}} />
                  <p className="text-sm" style={{color: '#718096'}}>
                    Letzte Aktualisierung: {new Date().toLocaleDateString('de-DE')}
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