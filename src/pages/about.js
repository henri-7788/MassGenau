import React from 'react';
import Layout from '../components/Layout';

export default function About() {
  return (
    <Layout 
      title="Über uns - markdown2pdf.io"
      description="Erfahren Sie mehr über markdown2pdf.io - den besten kostenlosen Markdown-zu-PDF Konverter."
    >
      <div className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Über markdown2pdf.io
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Die Mission: Markdown-zu-PDF Konvertierung so einfach und sicher wie möglich zu machen.
            </p>
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none">
            <h2>Warum markdown2pdf.io?</h2>
            <p>
              Als Entwickler und Content Creator wissen wir, wie frustrierend es sein kann, Markdown-Inhalte 
              in professionelle PDFs umzuwandeln. Die meisten Tools sind entweder zu kompliziert, unsicher 
              oder produzieren schlechte Ergebnisse.
            </p>

            <h2>Unsere Lösung</h2>
            <p>
              markdown2pdf.io wurde entwickelt, um diese Probleme zu lösen:
            </p>
            <ul>
              <li><strong>100% Client-Side</strong>: Ihre Daten verlassen niemals Ihren Browser</li>
              <li><strong>Professionelle Templates</strong>: GitHub, Academic, Clean - für jeden Anwendungsfall</li>
              <li><strong>Echte Live-Preview</strong>: Sehen Sie Änderungen sofort</li>
              <li><strong>Moderne Technologie</strong>: Built with React, Next.js und modernen Web-Standards</li>
            </ul>

            <h2>Datenschutz & Sicherheit</h2>
            <p>
              Datenschutz steht bei uns an erster Stelle. Alle Konvertierungen erfolgen vollständig lokal 
              in Ihrem Browser. Keine Server, keine Uploads, keine Speicherung - maximale Sicherheit für Ihre Inhalte.
            </p>

            <h2>Open Source</h2>
            <p>
              Wir glauben an Transparenz. Der gesamte Code ist auf GitHub verfügbar und kann von jedem 
              eingesehen und verbessert werden.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}