import React, { useState, useEffect, useRef } from 'react';
import { marked } from 'marked';
import { 
  Download, 
  Upload, 
  Eye, 
  Code, 
  FileText, 
  Settings, 
  Copy,
  RefreshCw,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

// Markdown Editor Component (simplified - would use Monaco in production)
const MarkdownEditor = ({ value, onChange, onFileUpload }) => {
  const fileInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'text/markdown' || file.name.endsWith('.md')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        onFileUpload(e.target.result);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="relative h-full">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <div className="flex items-center space-x-2">
          <Code className="w-5 h-5" style={{color: '#C99412'}} />
          <span className="font-medium" style={{color: '#2D3748'}}>Markdown Editor</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center space-x-2 px-3 py-2 text-sm bg-white border rounded-lg transition-colors"
            style={{borderColor: '#d1dfed', color: '#2D3748'}}
            onMouseOver={(e) => e.target.style.backgroundColor = '#f8f9fa'}
            onMouseOut={(e) => e.target.style.backgroundColor = 'white'}
          >
            <Upload className="w-4 h-4" />
            <span>Upload .md</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".md,.markdown"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      </div>
      
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`# Willkommen bei markdown2pdf.io

Beginnen Sie hier mit dem Schreiben Ihres Markdown-Inhalts...

## Features
- **Fettgedruckter Text**
- *Kursiver Text*
- \`Code snippets\`
- Links: [markdown2pdf.io](https://markdown2pdf.io)

## Listen
1. Nummerierte Liste
2. Zweiter Punkt

- Unnummerierte Liste
- Zweiter Punkt

## Code
\`\`\`javascript
function convertToPDF() {
  return 'Awesome PDF!';
}
\`\`\`

> Dieses ist ein Zitat

Viel Spaß beim Konvertieren! 🚀`}
        className="w-full h-full p-6 bg-white font-mono text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 border-0"
        style={{color: '#2D3748', '--tw-ring-color': '#193559', minHeight: 'calc(100vh - 200px)'}}
      />
    </div>
  );
};

// PDF Preview Component
const PDFPreview = ({ htmlContent, isLoading, template, setTemplate }) => {
  return (
    <div className="relative h-full">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <div className="flex items-center space-x-2">
          <Eye className="w-5 h-5" style={{color: '#C99412'}} />
          <span className="font-medium" style={{color: '#2D3748'}}>PDF Preview</span>
        </div>
        <div className="flex items-center space-x-2">
          <select 
            value={template}
            onChange={(e) => setTemplate(e.target.value)}
            className="px-3 py-2 text-sm bg-white border rounded-lg focus:ring-2"
            style={{borderColor: '#d1dfed', color: '#2D3748', '--tw-ring-color': '#193559'}}
          >
            <option value="github">GitHub Style</option>
            <option value="clean">Clean Style</option>
            <option value="academic">Academic Style</option>
            <option value="business">Business Style</option>
          </select>
        </div>
      </div>

      <div className="p-6 bg-white h-full overflow-auto">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <RefreshCw className="w-8 h-8 animate-spin" style={{color: '#C99412'}} />
            <span className="ml-3" style={{color: '#718096'}}>Generating Preview...</span>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            {/* PDF Preview Container */}
            <div 
              className="bg-white shadow-lg rounded-lg p-8 prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

// Main Converter Component
const MarkdownConverter = () => {
  const [markdown, setMarkdown] = useState('');
  const [htmlContent, setHtmlContent] = useState('');
  const [template, setTemplate] = useState('github');
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  // Convert markdown to HTML
  useEffect(() => {
    if (markdown.trim()) {
      setIsLoading(true);
      
      // Configure marked options for GitHub-flavored markdown
      marked.setOptions({
        breaks: true,
        gfm: true,
        highlight: function(code, language) {
          // In production, use a syntax highlighter like highlight.js
          return `<pre><code class="language-${language}">${code}</code></pre>`;
        }
      });

      // Convert with slight delay for smooth UX
      const timer = setTimeout(() => {
        try {
          const html = marked(markdown);
          setHtmlContent(html);
        } catch (error) {
          console.error('Markdown conversion error:', error);
          showNotification('Fehler beim Konvertieren des Markdown', 'error');
        }
        setIsLoading(false);
      }, 300);

      return () => clearTimeout(timer);
    } else {
      setHtmlContent('');
      setIsLoading(false);
    }
  }, [markdown]);

  const handleFileUpload = (content) => {
    setMarkdown(content);
    showNotification('Datei erfolgreich hochgeladen!', 'success');
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDownloadPDF = async () => {
    if (!htmlContent.trim()) {
      showNotification('Bitte geben Sie zunächst Markdown-Inhalt ein', 'error');
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('/api/convert-to-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          html: htmlContent,
          template: template,
          filename: 'document'
        }),
      });

      if (!response.ok) {
        throw new Error('PDF-Generierung fehlgeschlagen');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `document-${Date.now()}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      showNotification('PDF erfolgreich generiert und heruntergeladen!', 'success');
    } catch (error) {
      console.error('PDF generation error:', error);
      showNotification('Fehler bei der PDF-Generierung. Bitte versuchen Sie es erneut.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      showNotification('Markdown in Zwischenablage kopiert!', 'success');
    } catch (error) {
      showNotification('Fehler beim Kopieren', 'error');
    }
  };

  return (
    <section id="converter" className="py-16" style={{backgroundColor: '#F8F9FA'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{color: '#2D3748'}}>
            Markdown zu PDF Converter
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{color: '#718096'}}>
            Geben Sie Ihren Markdown-Text ein oder laden Sie eine .md-Datei hoch. 
            Sehen Sie die Live-Vorschau und laden Sie Ihr PDF herunter.
          </p>
        </div>

        {/* Converter Interface */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-b" style={{backgroundColor: '#e8eff6', borderBottomColor: '#d1dfed'}}>
            <div className="flex items-center space-x-4">
              <FileText className="w-6 h-6" style={{color: '#C99412'}} />
              <span className="font-semibold" style={{color: '#2D3748'}}>
                Live Markdown Converter
              </span>
            </div>
            
            <div className="flex items-center space-x-2 mt-4 sm:mt-0">
              <button
                onClick={copyToClipboard}
                className="flex items-center space-x-2 px-4 py-2 text-sm rounded-lg transition-colors"
                style={{backgroundColor: '#e8eff6', color: '#2D3748'}}
                onMouseOver={(e) => e.target.style.backgroundColor = '#d1dfed'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#e8eff6'}
              >
                <Copy className="w-4 h-4" />
                <span className="hidden sm:inline">Kopieren</span>
              </button>
              
              <button
                onClick={handleDownloadPDF}
                disabled={isLoading || !htmlContent.trim()}
                className="flex items-center space-x-2 px-6 py-2 text-white font-medium rounded-lg transition-colors shadow-md hover:shadow-lg disabled:cursor-not-allowed"
                style={{backgroundColor: isLoading || !htmlContent.trim() ? '#9ca3af' : '#C99412'}}
                onMouseOver={(e) => !e.target.disabled && (e.target.style.backgroundColor = '#b8830e')}
                onMouseOut={(e) => !e.target.disabled && (e.target.style.backgroundColor = '#C99412')}
              >
                {isLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                <span>PDF Download</span>
              </button>
            </div>
          </div>

          {/* Split View */}
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
            {/* Left Panel - Markdown Editor */}
            <div className="border-r border-gray-200 dark:border-gray-700">
              <MarkdownEditor 
                value={markdown}
                onChange={setMarkdown}
                onFileUpload={handleFileUpload}
              />
            </div>

            {/* Right Panel - PDF Preview */}
            <div>
              <PDFPreview 
                htmlContent={htmlContent}
                isLoading={isLoading}
                template={template}
                setTemplate={setTemplate}
              />
            </div>
          </div>
        </div>

        {/* Quick Start Tips */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <Upload className="w-8 h-8 mx-auto mb-3" style={{color: '#C99412'}} />
            <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>1. Eingabe</h3>
            <p className="text-sm" style={{color: '#718096'}}>
              Schreiben Sie Markdown oder laden Sie eine .md-Datei hoch
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <Eye className="w-8 h-8 mx-auto mb-3" style={{color: '#C99412'}} />
            <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>2. Vorschau</h3>
            <p className="text-sm" style={{color: '#718096'}}>
              Sehen Sie Ihr PDF in der Live-Vorschau
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <Download className="w-8 h-8 mx-auto mb-3" style={{color: '#C99412'}} />
            <h3 className="font-semibold mb-2" style={{color: '#2D3748'}}>3. Download</h3>
            <p className="text-sm" style={{color: '#718096'}}>
              Laden Sie Ihr professionelles PDF herunter
            </p>
          </div>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 flex items-center p-4 rounded-lg shadow-lg transform transition-all duration-300 ${
          notification.type === 'success' 
            ? 'bg-green-500 text-white' 
            : 'bg-red-500 text-white'
        }`}>
          {notification.type === 'success' ? (
            <CheckCircle className="w-5 h-5 mr-2" />
          ) : (
            <AlertCircle className="w-5 h-5 mr-2" />
          )}
          {notification.message}
        </div>
      )}
    </section>
  );
};

export default MarkdownConverter;