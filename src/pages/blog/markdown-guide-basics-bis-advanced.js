import React from 'react';
import Layout from '../../components/Layout';
import { Calendar, Clock, User, BookOpen, Code, CheckCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function MarkdownGuideBasicsAdvanced() {
  return (
    <Layout 
      title="Der ultimative Guide zu Markdown: Von Basics bis Advanced Techniken | Blog"
      description="Entdecken Sie die Kraft von Markdown! In diesem umfassenden Guide lernen Sie alles von den Grundlagen bis zu fortgeschrittenen Techniken für professionelle Dokumentation. Mit Beispielen und Praxis-Tipps."
    >
      {/* Header Section */}
      <article className="py-16 px-4 sm:px-6 lg:px-8" style={{backgroundColor: '#F8F9FA'}}>
        <div className="max-w-4xl mx-auto">
          {/* Back to Blog */}
          <div className="mb-8">
            <Link href="/blog" className="inline-flex items-center space-x-2 text-sm font-medium hover:opacity-80 transition-opacity" style={{color: '#C99412'}}>
              <ArrowLeft className="w-4 h-4" />
              <span>Zurück zum Blog</span>
            </Link>
          </div>

          {/* Article Header */}
          <header className="mb-12">
            <div className="flex items-center space-x-4 mb-6">
              <span className="px-3 py-1 rounded-full text-sm font-medium" style={{backgroundColor: '#C99412', color: 'white'}}>
                Tutorial
              </span>
              <span className="inline-block px-2 py-1 rounded text-xs font-medium" style={{backgroundColor: '#f4f7fa', color: '#193559'}}>
                Featured
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" style={{color: '#2D3748'}}>
              Der ultimative Guide zu Markdown: Von Basics bis Advanced Techniken
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-sm" style={{color: '#718096'}}>
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>markdown2pdf.io Team</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>15. Januar 2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>8 Min. Lesezeit</span>
              </div>
            </div>
          </header>

          {/* Article Content */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              
              {/* Introduction */}
              <div className="mb-8">
                <p className="text-xl leading-relaxed" style={{color: '#718096'}}>
                  Markdown ist eine der wichtigsten Fähigkeiten für moderne Entwickler, Technische Redakteure und Content-Ersteller. 
                  In diesem umfassenden Guide zeigen wir Ihnen alles, was Sie über Markdown wissen müssen – 
                  von den absoluten Grundlagen bis hin zu fortgeschrittenen Techniken für professionelle Dokumentation.
                </p>
              </div>

              {/* Inhaltsverzeichnis */}
              <div className="bg-gray-50 rounded-xl p-6 mb-8" style={{backgroundColor: '#F8F9FA'}}>
                <h2 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>Inhaltsverzeichnis</h2>
                <ul className="space-y-2" style={{color: '#718096'}}>
                  <li><a href="#was-ist-markdown" className="hover:underline" style={{color: '#C99412'}}>1. Was ist Markdown?</a></li>
                  <li><a href="#grundlagen" className="hover:underline" style={{color: '#C99412'}}>2. Die Grundlagen</a></li>
                  <li><a href="#formatierung" className="hover:underline" style={{color: '#C99412'}}>3. Text-Formatierung</a></li>
                  <li><a href="#listen-tabellen" className="hover:underline" style={{color: '#C99412'}}>4. Listen und Tabellen</a></li>
                  <li><a href="#links-bilder" className="hover:underline" style={{color: '#C99412'}}>5. Links und Bilder</a></li>
                  <li><a href="#code-blocks" className="hover:underline" style={{color: '#C99412'}}>6. Code-Blöcke und Syntax-Highlighting</a></li>
                  <li><a href="#advanced-techniken" className="hover:underline" style={{color: '#C99412'}}>7. Advanced Techniken</a></li>
                  <li><a href="#best-practices" className="hover:underline" style={{color: '#C99412'}}>8. Best Practices</a></li>
                </ul>
              </div>

              {/* Section 1 */}
              <section id="was-ist-markdown" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>
                  1. Was ist Markdown?
                </h2>
                
                <p className="mb-4" style={{color: '#718096'}}>
                  Markdown ist eine leichtgewichtige Markup-Sprache, die 2004 von John Gruber entwickelt wurde. 
                  Das Hauptziel war es, eine einfache und intuitive Syntax zu schaffen, die sowohl für Menschen 
                  als auch für Maschinen gut lesbar ist.
                </p>

                <div className="bg-primary-50 rounded-xl p-6 mb-6" style={{backgroundColor: '#f4f7fa'}}>
                  <div className="flex items-center space-x-2 mb-3">
                    <CheckCircle className="w-5 h-5" style={{color: '#193559'}} />
                    <h3 className="font-semibold" style={{color: '#2D3748'}}>Warum Markdown verwenden?</h3>
                  </div>
                  <ul className="space-y-2" style={{color: '#2D3748'}}>
                    <li><strong>Einfach zu lernen:</strong> Die Syntax ist intuitiv und schnell zu erfassen</li>
                    <li><strong>Plattformunabhängig:</strong> Funktioniert überall, von GitHub bis zu Static Site Generators</li>
                    <li><strong>Zukunftssicher:</strong> Plain Text ist immer lesbar, egal welche Software</li>
                    <li><strong>Fokus auf Content:</strong> Weniger Ablenkung durch komplexe Formatierung</li>
                    <li><strong>Versionskontrolle-freundlich:</strong> Perfect für Git und andere VCS</li>
                  </ul>
                </div>
              </section>

              {/* Section 2 */}
              <section id="grundlagen" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>
                  2. Die Grundlagen
                </h2>

                <h3 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>Überschriften</h3>
                <p className="mb-4" style={{color: '#718096'}}>
                  Überschriften werden mit Hash-Zeichen (#) erstellt. Die Anzahl der Hash-Zeichen bestimmt die Hierarchie-Ebene:
                </p>
                
                <div className="bg-gray-900 rounded-xl p-6 mb-6 overflow-x-auto">
                  <pre className="text-gray-100 text-sm">
{`# Überschrift 1 (H1)
## Überschrift 2 (H2)
### Überschrift 3 (H3)
#### Überschrift 4 (H4)
##### Überschrift 5 (H5)
###### Überschrift 6 (H6)`}
                  </pre>
                </div>

                <div className="border-l-4 pl-6 mb-6" style={{borderColor: '#C99412'}}>
                  <p className="text-sm" style={{color: '#718096'}}>
                    <strong>Tipp:</strong> Verwenden Sie nur eine H1 pro Dokument und halten Sie die 
                    Hierarchie konsistent für bessere SEO und Lesbarkeit.
                  </p>
                </div>
              </section>

              {/* Section 3 */}
              <section id="formatierung" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>
                  3. Text-Formatierung
                </h2>

                <div className="grid md:grid-cols-2 gap-8 mb-6">
                  <div>
                    <h4 className="font-semibold mb-3" style={{color: '#2D3748'}}>Markdown-Syntax:</h4>
                    <div className="bg-gray-900 rounded-xl p-4">
                      <pre className="text-gray-100 text-sm">
{`**Fett gedruckt**
*Kursiv*
~~Durchgestrichen~~
\`Inline Code\`

> Blockquote
> Mehrzeiliger Text`}
                      </pre>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3" style={{color: '#2D3748'}}>Ergebnis:</h4>
                    <div className="bg-white border rounded-xl p-4">
                      <p><strong>Fett gedruckt</strong></p>
                      <p><em>Kursiv</em></p>
                      <p><del>Durchgestrichen</del></p>
                      <p><code className="bg-gray-100 px-2 py-1 rounded">Inline Code</code></p>
                      <blockquote className="border-l-4 pl-4 mt-4" style={{borderColor: '#C99412', color: '#718096'}}>
                        Blockquote<br />
                        Mehrzeiliger Text
                      </blockquote>
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 4 */}
              <section id="listen-tabellen" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>
                  4. Listen und Tabellen
                </h2>

                <h3 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>Listen</h3>
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="font-semibold mb-3" style={{color: '#2D3748'}}>Ungeordnete Liste:</h4>
                    <div className="bg-gray-900 rounded-xl p-4">
                      <pre className="text-gray-100 text-sm">
{`- Element 1
- Element 2
  - Unter-Element
  - Noch ein Unter-Element
- Element 3`}
                      </pre>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3" style={{color: '#2D3748'}}>Geordnete Liste:</h4>
                    <div className="bg-gray-900 rounded-xl p-4">
                      <pre className="text-gray-100 text-sm">
{`1. Erstes Element
2. Zweites Element
   1. Unter-Punkt
   2. Noch ein Unter-Punkt
3. Drittes Element`}
                      </pre>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>Tabellen</h3>
                <p className="mb-4" style={{color: '#718096'}}>
                  Markdown unterstützt einfache Tabellen mit Pipe-Zeichen (|):
                </p>
                <div className="bg-gray-900 rounded-xl p-6 mb-4 overflow-x-auto">
                  <pre className="text-gray-100 text-sm">
{`| Feature | Markdown | Word | HTML |
|---------|----------|------|------|
| Einfachheit | ✅ | ❌ | ❌ |
| Lesbarkeit | ✅ | ⚠️ | ❌ |
| Versionskontrolle | ✅ | ❌ | ✅ |
| Plattformunabhängig | ✅ | ❌ | ✅ |`}
                  </pre>
                </div>
              </section>

              {/* Section 5 */}
              <section id="links-bilder" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>
                  5. Links und Bilder
                </h2>

                <h3 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>Links</h3>
                <div className="bg-gray-900 rounded-xl p-6 mb-6 overflow-x-auto">
                  <pre className="text-gray-100 text-sm">
{`[Linktext](https://example.com)
[Link mit Titel](https://example.com "Titel beim Hover")

<!-- Referenz-Links -->
[Markdown Guide][1]
[GitHub][2]

[1]: https://www.markdownguide.org
[2]: https://github.com`}
                  </pre>
                </div>

                <h3 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>Bilder</h3>
                <div className="bg-gray-900 rounded-xl p-6 mb-6 overflow-x-auto">
                  <pre className="text-gray-100 text-sm">
{`![Alt-Text](bild.png)
![Alt-Text](bild.png "Titel")

<!-- Bild als Link -->
[![Alt-Text](bild.png)](https://example.com)`}
                  </pre>
                </div>
              </section>

              {/* Section 6 */}
              <section id="code-blocks" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>
                  6. Code-Blöcke und Syntax-Highlighting
                </h2>

                <p className="mb-4" style={{color: '#718096'}}>
                  Für mehrzeiligen Code verwenden Sie drei Backticks (```) und können die Sprache für 
                  Syntax-Highlighting angeben:
                </p>

                <div className="bg-gray-900 rounded-xl p-6 mb-6 overflow-x-auto">
                  <pre className="text-gray-100 text-sm">
{`\`\`\`javascript
function convertMarkdownToPDF() {
  const markdown = editor.getValue();
  const html = marked.parse(markdown);
  const pdf = new jsPDF();
  pdf.html(html, {
    callback: function (doc) {
      doc.save('document.pdf');
    }
  });
}
\`\`\``}
                  </pre>
                </div>

                <div className="bg-green-50 rounded-xl p-6 mb-6" style={{backgroundColor: '#f0fdf4'}}>
                  <h4 className="font-semibold mb-3" style={{color: '#065f46'}}>Unterstützte Sprachen:</h4>
                  <div className="grid grid-cols-3 md:grid-cols-4 gap-2" style={{color: '#064e3b'}}>
                    <span>• JavaScript</span>
                    <span>• Python</span>
                    <span>• Java</span>
                    <span>• C++</span>
                    <span>• HTML</span>
                    <span>• CSS</span>
                    <span>• SQL</span>
                    <span>• Bash</span>
                    <span>• JSON</span>
                    <span>• XML</span>
                    <span>• YAML</span>
                    <span>• und viele mehr...</span>
                  </div>
                </div>
              </section>

              {/* Section 7 */}
              <section id="advanced-techniken" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>
                  7. Advanced Techniken
                </h2>

                <h3 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>GitHub-Flavored Markdown (GFM)</h3>
                <p className="mb-4" style={{color: '#718096'}}>
                  GFM erweitert Standard-Markdown um nützliche Features:
                </p>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-2" style={{color: '#2D3748'}}>Task Lists:</h4>
                    <div className="bg-gray-900 rounded-xl p-4">
                      <pre className="text-gray-100 text-sm">
{`- [x] Markdown lernen
- [x] Erste Dokumente erstellen
- [ ] Advanced Features nutzen
- [ ] Eigenen Blog starten`}
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2" style={{color: '#2D3748'}}>Emoji-Support:</h4>
                    <div className="bg-gray-900 rounded-xl p-4">
                      <pre className="text-gray-100 text-sm">
{`:smile: :heart: :rocket: :fire: :thumbsup:`}
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2" style={{color: '#2D3748'}}>Mentions und Hash-Tags:</h4>
                    <div className="bg-gray-900 rounded-xl p-4">
                      <pre className="text-gray-100 text-sm">
{`@username #issue-number`}
                      </pre>
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 8 */}
              <section id="best-practices" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>
                  8. Best Practices
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-green-50 rounded-xl p-6" style={{backgroundColor: '#f0fdf4'}}>
                    <div className="flex items-center space-x-2 mb-4">
                      <CheckCircle className="w-5 h-5" style={{color: '#10B981'}} />
                      <h3 className="font-semibold" style={{color: '#065f46'}}>Do&apos;s</h3>
                    </div>
                    <ul className="space-y-2" style={{color: '#064e3b'}}>
                      <li>• Konsistente Überschriften-Hierarchie</li>
                      <li>• Leerzeilen für bessere Lesbarkeit</li>
                      <li>• Aussagekräftige Alt-Texte für Bilder</li>
                      <li>• Relative Links für interne Verweise</li>
                      <li>• Einheitliche Code-Einrückung</li>
                      <li>• Präzise und klare Sprache</li>
                    </ul>
                  </div>

                  <div className="bg-red-50 rounded-xl p-6" style={{backgroundColor: '#fef2f2'}}>
                    <div className="flex items-center space-x-2 mb-4">
                      <Code className="w-5 h-5" style={{color: '#DC2626'}} />
                      <h3 className="font-semibold" style={{color: '#991b1b'}}>Don&apos;ts</h3>
                    </div>
                    <ul className="space-y-2" style={{color: '#991b1b'}}>
                      <li>• Überschriften-Ebenen überspringen</li>
                      <li>• Zu lange Zeilen ({'>'}80 Zeichen)</li>
                      <li>• HTML-Tags ohne Notwendigkeit</li>
                      <li>• Broken Links oder Bilder</li>
                      <li>• Inkonsistente Formatierung</li>
                      <li>• Überflüssige Leerzeichen</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Fazit */}
              <section className="mb-8">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>
                  Fazit
                </h2>
                <p className="text-lg mb-4" style={{color: '#718096'}}>
                  Markdown ist ein mächtiges Werkzeug, das jedem Content-Ersteller, Entwickler und 
                  Dokumentations-Experten das Leben erheblich erleichtern kann. Von einfachen 
                  README-Dateien bis hin zu komplexen technischen Dokumentationen – Markdown bietet 
                  die perfekte Balance zwischen Einfachheit und Funktionalität.
                </p>
                <p className="text-lg" style={{color: '#718096'}}>
                  Mit den in diesem Guide gelernten Techniken können Sie professionelle Dokumente 
                  erstellen und diese mit unserem <Link href="/" className="font-medium underline" style={{color: '#C99412'}}>
                  markdown2pdf.io Converter</Link> in hochwertige PDFs umwandeln.
                </p>
              </section>

              {/* CTA */}
              <div className="bg-primary-50 rounded-2xl p-8 text-center" style={{backgroundColor: '#f4f7fa'}}>
                <h3 className="text-2xl font-bold mb-4" style={{color: '#2D3748'}}>
                  Bereit, Ihre Markdown-Dateien in PDFs umzuwandeln?
                </h3>
                <p className="mb-6" style={{color: '#718096'}}>
                  Nutzen Sie unseren kostenlosen Online-Converter und erstellen Sie 
                  professionelle PDFs aus Ihren Markdown-Dokumenten.
                </p>
                <Link href="/" className="inline-block px-8 py-4 rounded-xl font-medium text-white transition-all duration-300 shadow-lg hover:shadow-xl" style={{backgroundColor: '#C99412'}}>
                  Jetzt kostenlos konvertieren
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
}