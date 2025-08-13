import React from 'react';
import Layout from '../../components/Layout';
import { Calendar, Clock, User, GitBranch, CheckCircle, Code, FileText, Lightbulb, Table, List, ArrowRight, Github, Star, Eye } from 'lucide-react';
import Link from 'next/link';

const GithubFlavoredMarkdownGuide = () => {
  return (
    <Layout
      title="GitHub Flavored Markdown (GFM) Guide 2024: Meistern Sie GFM für perfekte READMEs | markdown2pdf.io"
      description="✅ GitHub Flavored Markdown (GFM) lernen ✅ Perfekte READMEs schreiben ✅ Task Lists, Tabellen, Syntax Highlighting ✅ GFM zu PDF konvertieren - Kostenloser Guide"
    >
      <article className="py-16 px-4 sm:px-6 lg:px-8" style={{backgroundColor: '#F8F9FA'}}>
        <div className="max-w-4xl mx-auto">
          <header className="mb-12 text-center">
            <div className="flex justify-center items-center space-x-4 mb-6">
              <span className="px-3 py-1 rounded-full text-sm font-medium" style={{backgroundColor: '#193559', color: 'white'}}>
                Entwickler-Guide
              </span>
              <span className="px-3 py-1 rounded-full text-sm font-medium" style={{backgroundColor: '#C99412', color: 'white'}}>
                GitHub
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" style={{color: '#2D3748'}}>
              GitHub Flavored Markdown (GFM) Guide 2024: Meistern Sie GFM für perfekte READMEs
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm" style={{color: '#718096'}}>
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Das markdown2pdf.io Team</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>15. Januar 2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>11 Min. Lesezeit</span>
              </div>
            </div>
          </header>

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <p className="text-xl leading-relaxed mb-8" style={{color: '#718096'}}>
                GitHub Flavored Markdown (GFM) ist die erweiterte Version von Standard-Markdown und der absolute Standard für Entwickler-Dokumentation auf GitHub. In diesem umfassenden Guide lernen Sie alle GFM-Features kennen und erfahren, wie Sie professionelle READMEs erstellen, die sich auch perfekt als PDF exportieren lassen.
              </p>

              <div className="bg-gray-50 rounded-xl p-6 mb-8" style={{backgroundColor: '#f8fafc'}}>
                <div className="flex items-center space-x-2 mb-3">
                  <Github className="w-5 h-5" style={{color: '#193559'}} />
                  <h3 className="font-semibold" style={{color: '#2D3748'}}>Was ist GitHub Flavored Markdown?</h3>
                </div>
                <p style={{color: '#2D3748'}}>
                  GFM ist GitHub&apos;s eigene Markdown-Erweiterung, die speziell für die Bedürfnisse von Entwicklern entwickelt wurde. Es fügt wichtige Features wie Tabellen, Task Lists, Syntax-Highlighting und automatische Verlinkungen hinzu.
                </p>
              </div>

              <section id="grundlegende-unterschiede" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>1. GFM vs. Standard Markdown: Die wichtigsten Unterschiede</h2>
                <p className="mb-6" style={{color: '#718096'}}>
                  GitHub Flavored Markdown erweitert Standard-Markdown um praktische Features, die bei der Entwickler-Dokumentation unverzichtbar sind. Hier sind die wichtigsten Unterschiede:
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-red-50 rounded-xl p-6" style={{backgroundColor: '#fef2f2'}}>
                    <h3 className="font-semibold mb-3 text-red-800">Standard Markdown</h3>
                    <ul className="space-y-2 text-sm text-red-700">
                      <li>• Keine Tabellen</li>
                      <li>• Kein Syntax-Highlighting</li>
                      <li>• Keine Task Lists</li>
                      <li>• Keine automatischen Links</li>
                      <li>• Keine Strikethrough</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 rounded-xl p-6" style={{backgroundColor: '#f0fdf4'}}>
                    <h3 className="font-semibold mb-3 text-green-800">GitHub Flavored Markdown</h3>
                    <ul className="space-y-2 text-sm text-green-700">
                      <li>• ✅ Erweiterte Tabellen</li>
                      <li>• ✅ 100+ Syntax-Highlighting Sprachen</li>
                      <li>• ✅ Interaktive Task Lists</li>
                      <li>• ✅ Automatische URL-Verlinkung</li>
                      <li>• ✅ Strikethrough Text</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section id="tabellen-meistern" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>2. Erweiterte Tabellen: Daten professionell präsentieren</h2>
                <p className="mb-4" style={{color: '#718096'}}>
                  Tabellen sind eines der mächtigsten Features von GFM. Sie können Spalten ausrichten, komplexe Datenstrukturen darstellen und sogar HTML-Elemente einbetten.
                </p>

                <h3 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>Grundlegende Tabellenstruktur</h3>
                <div className="bg-gray-900 rounded-xl p-6 mb-6 overflow-x-auto">
                  <pre className="text-gray-100 text-sm">
{`| Feature | Unterstützung | Beschreibung |
|---------|---------------|--------------|
| Basis Markdown | ✅ | Überschriften, Listen, Links |
| Tabellen | ✅ | Strukturierte Datendarstellung |
| Code-Blöcke | ✅ | Syntax-Highlighting |
| Task Lists | ✅ | Checkboxen für Aufgaben |`}
                  </pre>
                </div>

                <h3 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>Spalten-Ausrichtung</h3>
                <p className="mb-4" style={{color: '#718096'}}>
                  Mit Doppelpunkten können Sie die Ausrichtung der Spalten steuern:
                </p>
                <div className="bg-gray-900 rounded-xl p-6 mb-6 overflow-x-auto">
                  <pre className="text-gray-100 text-sm">
{`| Linksbündig | Zentriert | Rechtsbündig |
|:------------|:---------:|--------------:|
| Text links  | Text mitte| Text rechts   |
| Weitere     | Daten     | 1.234,56 €    |
| Zeile       | hier      | 999,99 €      |`}
                  </pre>
                </div>

                <div className="bg-blue-50 rounded-xl p-6 mb-6" style={{backgroundColor: '#f0f7ff'}}>
                  <div className="flex items-center space-x-2 mb-3">
                    <Table className="w-5 h-5" style={{color: '#193559'}} />
                    <h3 className="font-semibold" style={{color: '#2D3748'}}>Pro-Tipp: Tabellen in PDFs</h3>
                  </div>
                  <p style={{color: '#2D3748'}}>
                    GFM-Tabellen sehen auch in PDF-Exporten fantastisch aus! Unser Markdown-zu-PDF-Converter behält die Formatierung bei und erstellt professionell aussehende Tabellen mit korrekter Ausrichtung.
                  </p>
                </div>
              </section>
              
              <section id="task-lists-projektmanagement" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>3. Task Lists: Projektmanagement in Markdown</h2>
                <p className="mb-4" style={{color: '#718096'}}>
                  Task Lists sind ideal für Issue-Tracking, Projekt-Roadmaps und Checklisten. GitHub macht sie sogar interaktiv - Sie können Checkboxen direkt im Browser anklicken.
                </p>

                <h3 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>Basis Task Lists</h3>
                <div className="bg-gray-900 rounded-xl p-6 mb-6 overflow-x-auto">
                  <pre className="text-gray-100 text-sm">
{`## Release Checklist v2.1

- [x] Feature-Entwicklung abgeschlossen
- [x] Unit Tests geschrieben und bestanden
- [x] Integration Tests erfolgreich
- [ ] Code Review durchgeführt
- [ ] Dokumentation aktualisiert
- [ ] Beta-Testing mit Kunden
- [ ] Release Notes verfasst
- [ ] Deployment auf Production

### Bekannte Issues
- [ ] Bug #123: Mobile Ansicht optimieren
- [x] Bug #124: Login-Problem behoben
- [ ] Feature #125: Dark Mode implementieren`}
                  </pre>
                </div>

                <h3 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>Verschachtelte Task Lists</h3>
                <div className="bg-gray-900 rounded-xl p-6 mb-6 overflow-x-auto">
                  <pre className="text-gray-100 text-sm">
{`- [ ] Frontend-Entwicklung
  - [x] React Components erstellen
  - [x] Styling mit Tailwind CSS
  - [ ] State Management implementieren
    - [x] Redux Store aufsetzen
    - [ ] Actions definieren
    - [ ] Reducers implementieren
- [ ] Tests schreiben
- [ ] Backend-Entwicklung
  - [x] API Endpoints definieren
  - [ ] Datenbank Schema erstellen
  - [ ] Authentication implementieren`}
                  </pre>
                </div>
              </section>

              <section id="syntax-highlighting-mastery" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>4. Syntax-Highlighting: Code perfekt präsentieren</h2>
                <p className="mb-4" style={{color: '#718096'}}>
                  GFM unterstützt Syntax-Highlighting für über 100 Programmiersprachen. Das macht Code-Beispiele nicht nur schöner, sondern auch viel lesbarer.
                </p>

                <h3 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>Beliebte Sprachen</h3>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold mb-2" style={{color: '#2D3748'}}>JavaScript/TypeScript</h4>
                    <div className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
                      <pre className="text-gray-100 text-sm">
{`\`\`\`javascript
// Markdown zu PDF konvertieren
async function convertToPDF(markdown) {
  const options = {
    template: 'github',
    toc: true,
    highlight: true
  };
  
  return await markdownToPdf(markdown, options);
}
\`\`\``}
                      </pre>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2" style={{color: '#2D3748'}}>Python</h4>
                    <div className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
                      <pre className="text-gray-100 text-sm">
{`\`\`\`python
import markdown
from weasyprint import HTML

def md_to_pdf(markdown_text):
    html = markdown.markdown(markdown_text)
    HTML(string=html).write_pdf("output.pdf")
    return "PDF erstellt!"
\`\`\``}
                      </pre>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>Weitere unterstützte Sprachen</h3>
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <div className="grid md:grid-cols-3 gap-4 text-sm" style={{color: '#2D3748'}}>
                    <div>
                      <strong>Web-Technologien:</strong>
                      <ul className="mt-2 space-y-1">
                        <li>• HTML</li>
                        <li>• CSS/SCSS</li>
                        <li>• JavaScript</li>
                        <li>• TypeScript</li>
                        <li>• JSX/TSX</li>
                      </ul>
                    </div>
                    <div>
                      <strong>Backend-Sprachen:</strong>
                      <ul className="mt-2 space-y-1">
                        <li>• Python</li>
                        <li>• Java</li>
                        <li>• C#</li>
                        <li>• Go</li>
                        <li>• Rust</li>
                      </ul>
                    </div>
                    <div>
                      <strong>DevOps/Config:</strong>
                      <ul className="mt-2 space-y-1">
                        <li>• YAML</li>
                        <li>• JSON</li>
                        <li>• Dockerfile</li>
                        <li>• Bash</li>
                        <li>• SQL</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              <section id="automatische-features" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>5. Automatische Features von GFM</h2>
                <p className="mb-6" style={{color: '#718096'}}>
                  GFM erkennt automatisch viele Muster und konvertiert sie in klickbare Links oder formatierte Texte.
                </p>

                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="font-semibold mb-3" style={{color: '#2D3748'}}>Automatische URL-Verlinkung</h3>
                    <div className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
                      <pre className="text-gray-100 text-sm">
{`Besuchen Sie https://markdown2pdf.io für den besten 
Markdown-zu-PDF-Converter online!

GitHub Repository: https://github.com/user/repo
Email Support: support@markdown2pdf.io`}
                      </pre>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="font-semibold mb-3" style={{color: '#2D3748'}}>GitHub-spezifische Verlinkungen</h3>
                    <div className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
                      <pre className="text-gray-100 text-sm">
{`Issue-Referenzen: #123 
Pull Request: #456
Commit-Referenz: a1b2c3d
User-Mentions: @username
SHA-Hashes: 7d1a2b3c4e5f6g7h8i9j0k`}
                      </pre>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="font-semibold mb-3" style={{color: '#2D3748'}}>Strikethrough Text</h3>
                    <div className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
                      <pre className="text-gray-100 text-sm">
{`~~Diese Feature wurde entfernt~~
Die neue API ist viel ~~komplizierter~~ benutzerfreundlicher!`}
                      </pre>
                    </div>
                  </div>
                </div>
              </section>

              <section id="readme-best-practices" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>6. README Best Practices mit GFM</h2>
                <p className="mb-4" style={{color: '#718096'}}>
                  Ein professionelles README ist der Schlüssel zu einem erfolgreichen Open-Source-Projekt. Hier ist eine bewährte Struktur mit GFM:
                </p>

                <div className="bg-gray-900 rounded-xl p-6 mb-6 overflow-x-auto">
                  <pre className="text-gray-100 text-sm">
{`# Projektname

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)]()
[![Version](https://img.shields.io/badge/version-2.1.0-blue)]()
[![License](https://img.shields.io/badge/license-MIT-green)]()

> Kurze, prägnante Projektbeschreibung in einem Satz

## 🚀 Features

- [x] **Schnell**: Konvertierung in unter 2 Sekunden
- [x] **Flexibel**: Über 10 verschiedene PDF-Templates  
- [x] **Kostenlos**: 100% kostenfrei für alle Benutzer
- [ ] **API**: REST API für Entwickler (Coming Soon)

## 📋 Inhaltsverzeichnis

- [Installation](#installation)
- [Verwendung](#verwendung)
- [API Referenz](#api-referenz)
- [Beitrag leisten](#beitrag-leisten)
- [Lizenz](#lizenz)

## 🛠️ Installation

\`\`\`bash
# Via npm
npm install markdown2pdf

# Via yarn  
yarn add markdown2pdf

# Via CDN
<script src="https://cdn.markdown2pdf.io/v2/markdown2pdf.min.js"></script>
\`\`\`

## 💡 Verwendung

### Basis Konvertierung

\`\`\`javascript
import { convertToPDF } from 'markdown2pdf';

const markdownText = \`
# Mein Dokument
Dies ist ein **Beispiel**
\`;

const pdf = await convertToPDF(markdownText);
\`\`\`

### Erweiterte Optionen

\`\`\`javascript
const options = {
  template: 'github',
  toc: true,
  pageNumbers: true,
  headerFooter: {
    header: 'Mein Unternehmen',
    footer: '{{date}}'
  }
};

const pdf = await convertToPDF(markdownText, options);
\`\`\``}
                  </pre>
                </div>
              </section>

              <section id="pdf-export-workflow" className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>7. GFM zu PDF: Der perfekte Workflow</h2>
                <p className="mb-4" style={{color: '#718096'}}>
                  Ihre perfekt strukturierten GFM-Dokumente verdienen einen ebenso professionellen PDF-Export. Hier sind die besten Praktiken:
                </p>

                <div className="bg-green-50 rounded-xl p-6 mb-6" style={{backgroundColor: '#f0fdf4'}}>
                  <div className="flex items-center space-x-2 mb-3">
                    <FileText className="w-5 h-5" style={{color: '#059669'}} />
                    <h3 className="font-semibold" style={{color: '#2D3748'}}>GFM-Features im PDF</h3>
                  </div>
                  <div style={{color: '#2D3748'}}>
                    <p className="mb-3"><strong>Diese GFM-Features funktionieren perfekt im PDF:</strong></p>
                    <ul className="space-y-1">
                      <li>• ✅ Tabellen mit Ausrichtung</li>
                      <li>• ✅ Syntax-Highlighting (über 100 Sprachen)</li>
                      <li>• ✅ Task Lists (als Checkboxen)</li>
                      <li>• ✅ Strikethrough Text</li>
                      <li>• ✅ Automatische Inhaltsverzeichnisse</li>
                      <li>• ✅ Code-Block Nummerierung</li>
                    </ul>
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>README zu PDF Konvertierung</h3>
                <div className="space-y-4 mb-6">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 mt-1" style={{color: '#059669'}} />
                    <div>
                      <h4 className="font-semibold mb-1" style={{color: '#2D3748'}}>Template wählen</h4>
                      <p style={{color: '#718096'}}>GitHub-Template für READMEs, Academic für Dokumentationen</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 mt-1" style={{color: '#059669'}} />
                    <div>
                      <h4 className="font-semibold mb-1" style={{color: '#2D3748'}}>Inhaltsverzeichnis</h4>
                      <p style={{color: '#718096'}}>Automatische TOC-Generierung aus H1-H6 Überschriften</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 mt-1" style={{color: '#059669'}} />
                    <div>
                      <h4 className="font-semibold mb-1" style={{color: '#2D3748'}}>Code-Highlighting</h4>
                      <p style={{color: '#718096'}}>Alle GFM Syntax-Highlighting Sprachen werden unterstützt</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>Fazit: GFM als Standard für moderne Entwickler-Dokumentation</h2>
                <p className="text-lg mb-6" style={{color: '#718096'}}>
                  GitHub Flavored Markdown hat sich als der De-facto-Standard für Entwickler-Dokumentation etabliert - und das zu Recht. Die erweiterten Features wie Tabellen, Task Lists und Syntax-Highlighting machen es zum perfekten Werkzeug für professionelle READMEs, Issues und Dokumentationen.
                </p>
                <div className="bg-gray-50 rounded-lg p-6 mb-6" style={{backgroundColor: '#f9fafb'}}>
                  <h4 className="font-semibold mb-3" style={{color: '#2D3748'}}>📖 Verwandte Guides für Entwickler</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Link href="/blog/dokumentation-best-practices-entwickler" className="block font-medium hover:underline mb-2" style={{color: '#C99412'}}>
                        📚 Dokumentation Best Practices
                      </Link>
                      <p className="text-sm" style={{color: '#6b7280'}}>
                        Professionelle Docs as Code mit Markdown - CI/CD, Team-Kollaboration und mehr.
                      </p>
                    </div>
                    <div>
                      <Link href="/blog/profi-tipps-perfekte-pdf-dokumente" className="block font-medium hover:underline mb-2" style={{color: '#C99412'}}>
                        💡 15 Profi-Tipps für perfekte PDFs
                      </Link>
                      <p className="text-sm" style={{color: '#6b7280'}}>
                        Experten-Tipps für professionelle Formatierung und beeindruckende PDF-Ergebnisse.
                      </p>
                    </div>
                  </div>
                </div>
                
                <p className="text-lg mb-4" style={{color: '#718096'}}>
                  Der wahre Vorteil liegt in der Vielseitigkeit: Ihre GFM-Dokumente sehen nicht nur auf GitHub großartig aus, sondern lassen sich auch problemlos in hochwertige PDFs konvertieren. Mit unserem <Link href="/" className="font-medium underline" style={{color: '#C99412'}}>markdown2pdf.io Converter</Link> bleiben alle GFM-Features erhalten und werden professionell formatiert - perfekt für Kunden-Dokumentationen oder Archivierungen. Nutzen Sie auch unseren <Link href="/blog/kostenloser-online-markdown-zu-pdf-converter-anleitung" className="underline font-medium" style={{color: '#C99412'}}>detaillierten Converter-Guide</Link> für optimale Ergebnisse.
                </p>
              </section>

              <div className="bg-primary-50 rounded-2xl p-8 text-center" style={{backgroundColor: '#f4f7fa'}}>
                <h3 className="text-2xl font-bold mb-4" style={{color: '#2D3748'}}>
                  Bereit, Ihre GFM-Dokumente als PDF zu exportieren?
                </h3>
                <p className="mb-6" style={{color: '#718096'}}>
                  Konvertieren Sie Ihre GitHub READMEs und Dokumentationen in professionelle PDFs - kostenlos und ohne Anmeldung
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/" className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-medium text-white transition-all duration-300 shadow-lg hover:shadow-xl" style={{backgroundColor: '#C99412'}}>
                    <Github className="w-5 h-5 mr-2" />
                    GFM zu PDF konvertieren
                  </Link>
                  <Link href="/features" className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-medium transition-all duration-300 border-2" style={{color: '#C99412', borderColor: '#C99412'}}>
                    Alle Features ansehen
                    <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
};

export default GithubFlavoredMarkdownGuide;