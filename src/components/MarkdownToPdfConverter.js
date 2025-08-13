import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { marked } from 'marked';
import hljs from 'highlight.js';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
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
  CheckCircle,
  Palette,
  Zap
} from 'lucide-react';

// Template Styles für verschiedene PDF-Layouts
const TEMPLATES = {
  github: {
    name: 'GitHub Style',
    icon: '🐙',
    styles: `
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      line-height: 1.6;
      color: #24292e;
      max-width: none;
      padding: 40px;
      
      h1, h2, h3, h4, h5, h6 {
        font-weight: 600;
        line-height: 1.25;
        margin-top: 24px;
        margin-bottom: 16px;
      }
      
      h1 { font-size: 2em; border-bottom: 1px solid #eaecef; padding-bottom: 0.3em; }
      h2 { font-size: 1.5em; border-bottom: 1px solid #eaecef; padding-bottom: 0.3em; }
      h3 { font-size: 1.25em; }
      
      p { margin-bottom: 16px; }
      
      code {
        background-color: rgba(175, 184, 193, 0.2);
        padding: 0.2em 0.4em;
        border-radius: 6px;
        font-family: 'SFMono-Regular', Consolas, monospace;
        font-size: 85%;
      }
      
      pre {
        background-color: #f6f8fa;
        border-radius: 6px;
        padding: 16px;
        overflow: auto;
        margin-bottom: 16px;
      }
      
      pre code {
        background-color: transparent;
        padding: 0;
        font-size: 100%;
      }
      
      blockquote {
        border-left: 4px solid #dfe2e5;
        padding: 0 16px;
        color: #6a737d;
        margin: 0 0 16px 0;
      }
      
      ul, ol { margin-bottom: 16px; }
      li { margin-bottom: 0.25em; }
      
      table {
        border-collapse: collapse;
        width: 100%;
        margin-bottom: 16px;
      }
      
      table th, table td {
        border: 1px solid #dfe2e5;
        padding: 6px 13px;
      }
      
      table th {
        background-color: #f6f8fa;
        font-weight: 600;
      }
    `
  },
  clean: {
    name: 'Clean Minimal',
    icon: '✨',
    styles: `
      font-family: -apple-system, BlinkMacSystemFont, Inter, system-ui, sans-serif;
      line-height: 1.7;
      color: #1f2937;
      font-size: 16px;
      padding: 60px;
      
      h1, h2, h3, h4, h5, h6 {
        font-weight: 700;
        line-height: 1.3;
        margin-top: 2em;
        margin-bottom: 1em;
        color: #111827;
      }
      
      h1 { font-size: 2.5em; margin-top: 0; }
      h2 { font-size: 2em; }
      h3 { font-size: 1.5em; }
      
      p { 
        margin-bottom: 1.5em;
        text-align: justify;
      }
      
      code {
        background-color: #f3f4f6;
        padding: 0.25em 0.5em;
        border-radius: 4px;
        font-family: 'SF Mono', Monaco, monospace;
        font-size: 0.9em;
        color: #dc2626;
      }
      
      pre {
        background-color: #f9fafb;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        padding: 1.5em;
        margin: 1.5em 0;
        overflow: auto;
      }
      
      blockquote {
        border-left: 4px solid #3b82f6;
        padding: 0 1.5em;
        color: #4b5563;
        margin: 1.5em 0;
        font-style: italic;
      }
    `
  },
  academic: {
    name: 'Academic Paper',
    icon: '📚',
    styles: `
      font-family: 'Times New Roman', Times, serif;
      line-height: 1.8;
      color: #000;
      font-size: 12pt;
      text-align: justify;
      padding: 72px;
      
      h1, h2, h3, h4, h5, h6 {
        font-weight: bold;
        line-height: 1.2;
        margin-top: 24pt;
        margin-bottom: 12pt;
        text-align: left;
      }
      
      h1 { 
        font-size: 18pt; 
        margin-top: 0;
        text-align: center;
        page-break-after: avoid;
      }
      h2 { font-size: 16pt; }
      h3 { font-size: 14pt; }
      
      p { 
        margin-bottom: 12pt;
        text-indent: 0;
      }
      
      code {
        font-family: 'Courier New', monospace;
        font-size: 10pt;
        background-color: #f5f5f5;
        padding: 1pt 2pt;
      }
      
      pre {
        font-family: 'Courier New', monospace;
        font-size: 10pt;
        background-color: #f9f9f9;
        border: 1pt solid #ccc;
        padding: 12pt;
        margin: 12pt 0;
      }
      
      blockquote {
        margin: 12pt 24pt;
        padding: 0 12pt;
        border-left: 2pt solid #ccc;
        font-style: italic;
      }
    `
  }
};

const MarkdownToPdfConverter = () => {
  const [markdown, setMarkdown] = useState(`# 🚀 Willkommen bei markdown2pdf.io

Verwandeln Sie Ihr **Markdown** in professionelle PDFs - *sofort und kostenlos*.

## ✨ Features

- ⚡ **Blitzschnelle Konvertierung** - Alles passiert lokal in Ihrem Browser
- 🔒 **100% Datenschutz** - Ihre Inhalte verlassen niemals Ihren Computer  
- 📱 **Überall verfügbar** - Funktioniert auf jedem modernen Browser
- 🎨 **Professionelle Templates** - GitHub, Clean, Academic Styles

## 📝 Beispiel-Code

\`\`\`javascript
function convertMarkdownToPDF() {
  return 'Awesome PDF generated! 🎉';
}

const result = convertMarkdownToPDF();
console.log(result);
\`\`\`

## 📊 Tabellen-Support

| Feature | Status | Beschreibung |
|---------|--------|-------------|
| Markdown Parsing | ✅ | GitHub Flavored Markdown |
| PDF Export | ✅ | Client-side Generierung |
| Templates | ✅ | Mehrere professionelle Styles |
| File Upload | ✅ | Drag & Drop Support |

## 💡 Tipps

> **Pro-Tipp**: Probieren Sie verschiedene Templates aus, um den perfekten Look für Ihr Dokument zu finden!

Viel Spaß beim Konvertieren! 🚀`);

  const [selectedTemplate, setSelectedTemplate] = useState('clean');
  const [htmlPreview, setHtmlPreview] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [notification, setNotification] = useState(null);
  const [previewMode, setPreviewMode] = useState('split'); // 'split', 'preview', 'editor'

  // Configure marked with syntax highlighting
  useEffect(() => {
    marked.setOptions({
      highlight: function(code, lang) {
        const language = hljs.getLanguage(lang) ? lang : 'plaintext';
        return hljs.highlight(code, { language }).value;
      },
      langPrefix: 'hljs language-',
      breaks: true,
      gfm: true
    });
  }, []);

  // Convert markdown to HTML in real-time
  useEffect(() => {
    if (!markdown.trim()) {
      setHtmlPreview('');
      return;
    }
    
    try {
      const html = marked(markdown);
      setHtmlPreview(html);
    } catch (error) {
      console.error('Markdown conversion error:', error);
      setHtmlPreview('<p>Error processing markdown</p>');
    }
  }, [markdown]); // Direkter Trigger bei markdown Änderungen

  // File upload with drag & drop
  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file && (file.type === 'text/markdown' || file.name.endsWith('.md'))) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setMarkdown(e.target.result);
        showNotification('Datei erfolgreich geladen! 📄', 'success');
      };
      reader.readAsText(file);
    } else {
      showNotification('Bitte laden Sie eine .md Datei hoch', 'error');
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/markdown': ['.md', '.markdown']
    },
    multiple: false
  });

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      showNotification('Markdown kopiert! 📋', 'success');
    } catch (error) {
      showNotification('Fehler beim Kopieren', 'error');
    }
  };

  const generatePDF = async () => {
    if (!htmlPreview.trim()) {
      showNotification('Bitte geben Sie Markdown-Inhalt ein', 'error');
      return;
    }

    setIsGenerating(true);
    
    try {
      // Create temporary container for PDF generation
      const container = document.createElement('div');
      container.style.position = 'absolute';
      container.style.left = '-9999px';
      container.style.top = '0';
      container.style.width = '210mm'; // A4 width
      container.style.backgroundColor = 'white';
      container.style.fontFamily = 'Arial, sans-serif';
      
      // Apply template styles
      const template = TEMPLATES[selectedTemplate];
      const styleElement = document.createElement('style');
      styleElement.textContent = `
        .pdf-content {
          ${template.styles}
        }
        .pdf-content pre code {
          white-space: pre-wrap;
        }
      `;
      
      container.appendChild(styleElement);
      
      const contentDiv = document.createElement('div');
      contentDiv.className = 'pdf-content';
      contentDiv.innerHTML = htmlPreview;
      
      container.appendChild(contentDiv);
      document.body.appendChild(container);

      // Generate canvas from HTML
      const canvas = await html2canvas(container, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794, // A4 width in px at 96 DPI
        height: Math.max(1123, contentDiv.scrollHeight + 100) // A4 height or content height
      });

      // Create PDF
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgData = canvas.toDataURL('image/png');
      const imgWidth = 210; // A4 width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      
      // Download PDF
      const filename = `markdown-${selectedTemplate}-${Date.now()}.pdf`;
      pdf.save(filename);
      
      showNotification('PDF erfolgreich generiert! 🎉', 'success');
      
      // Cleanup
      document.body.removeChild(container);
      
    } catch (error) {
      console.error('PDF generation error:', error);
      showNotification('Fehler bei der PDF-Generierung', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="min-h-screen" style={{backgroundColor: '#F8F9FA'}}>
      {/* Hero Header */}
      <div className="relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl"></div>
          
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
          <div className="text-center mb-12">
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Markdown zu PDF
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-600 leading-relaxed mb-8 max-w-2xl mx-auto">
              Verwandeln Sie Ihre Markdown-Dateien direkt hier in professionelle PDFs. 
              Kostenlos, sicher und ohne Anmeldung.
            </p>
          </div>
        </div>
      </div>

      {/* Converter Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header with Tools (Brand Gradient: Marineblau → Gold) */}
          <div className="bg-primary-500 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <FileText className="w-6 h-6 text-white" />
                  <h3 className="text-xl font-semibold text-white">
                    Markdown → PDF
                  </h3>
                </div>

                {/* Template Selector */}
                <div className="flex items-center space-x-2">
                  <Palette className="w-4 h-4 text-white/80" />
                  <select
                    value={selectedTemplate}
                    onChange={(e) => setSelectedTemplate(e.target.value)}
                    className="px-3 py-2 text-sm bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-white/30 focus:outline-none"
                  >
                    {Object.entries(TEMPLATES).map(([key, template]) => (
                      <option key={key} value={key} className="text-gray-900">
                        {template.icon} {template.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                
                <button
                  onClick={copyToClipboard}
                  className="flex items-center space-x-2 px-3 py-2 text-sm bg-white/10 text-white/90 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  <span className="hidden sm:inline">Copy</span>
                </button>

                <button
                  onClick={generatePDF}
                  disabled={isGenerating || !htmlPreview.trim()}
                  className="flex items-center space-x-2 px-6 py-2 bg-white text-primary-600 font-medium rounded-lg hover:bg-gray-50 disabled:bg-gray-300 disabled:text-gray-500 transition-colors shadow-md hover:shadow-lg disabled:cursor-not-allowed"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Generiere...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>PDF Download</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Main Converter Interface */}
          <div className="grid gap-0 min-h-[32rem] md:grid-cols-2">
          
            {/* Markdown Editor */}
            
              <div className="bg-white overflow-hidden md:border-r border-gray-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 space-y-2 sm:space-y-0">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                      <Code className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-semibold text-gray-900">Markdown Editor</span>
                  </div>
                  
                  <div 
                    {...getRootProps()} 
                    className={`flex items-center space-x-2 px-4 py-2 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-200 ${
                      isDragActive 
                        ? 'border-primary-500 bg-primary-50 shadow-md transform scale-105' 
                        : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50 hover:shadow-sm'
                    }`}
                  >
                    <input {...getInputProps()} />
                    <Upload className="w-4 h-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700">
                      {isDragActive ? 'Drop hier!' : 'Upload .md'}
                    </span>
                  </div>
                </div>
                
                <textarea
                  value={markdown}
                  onChange={(e) => setMarkdown(e.target.value)}
                  placeholder="# Willkommen bei markdown2pdf.io

Verwandeln Sie Ihr **Markdown** in professionelle PDFs...

## ✨ Features
- ⚡ Blitzschnelle Konvertierung  
- 🔒 100% sicher & privat
- 🎨 Professionelle Templates
- 📱 Funktioniert überall

## 📝 Beispiel-Code
\`\`\`javascript
function hello() {
  return 'PDF generiert! 🎉';
}
\`\`\`

Beginnen Sie hier zu schreiben! 🚀"
                  className="w-full h-96 md:h-[32rem] p-6 bg-white text-gray-900 font-mono text-sm leading-relaxed resize-none focus:outline-none focus:ring-4 focus:ring-primary-500/20 border-0 selection:bg-primary-100"
                  style={{ fontFamily: 'SF Mono, Monaco, Menlo, monospace' }}
                />
              </div>
            

            {/* Live Preview */}
            
              <div className="bg-white overflow-hidden md:border-t md:border-t-gray-200 md:border-t-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 space-y-2 sm:space-y-0">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                      <Eye className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-semibold text-gray-900">Live Preview</span>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-2 bg-white px-3 py-2 rounded-xl shadow-sm border border-gray-200">
                      <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700">{TEMPLATES[selectedTemplate].name}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 h-96 md:h-[32rem] overflow-auto bg-white">
                  {htmlPreview ? (
                    <div 
                      key={`${selectedTemplate}-${htmlPreview.length}`} // Force re-render when template or content changes
                      className="prose prose-lg max-w-none pdf-preview transition-all duration-300 animate-fade-in"
                      dangerouslySetInnerHTML={{ __html: htmlPreview }}
                      style={{ 
                        fontFamily: selectedTemplate === 'academic' ? 'Times New Roman, Times, serif' : '-apple-system, BlinkMacSystemFont, Inter, system-ui, sans-serif',
                      }}
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-center text-gray-400">
                      <div>
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-2xl mb-4 group">
                          <FileText className="w-10 h-10 group-hover:scale-110 transition-transform duration-200" />
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2">Bereit für Ihren Inhalt</h3>
                        <p className="text-sm max-w-xs mx-auto">Beginnen Sie mit dem Schreiben im Editor und sehen Sie die Live-Vorschau hier</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            
          </div>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div className={`fixed top-20 right-4 z-50 flex items-center p-4 rounded-lg shadow-lg transform transition-all duration-300 ${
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

      {/* Custom styles for syntax highlighting */}
      <style jsx global>{`
        .pdf-preview pre {
          background-color: #f6f8fa !important;
          border: 1px solid #e1e4e8 !important;
          border-radius: 6px !important;
          padding: 16px !important;
          overflow: auto !important;
        }
        
        .pdf-preview code {
          background-color: rgba(175, 184, 193, 0.2) !important;
          padding: 0.2em 0.4em !important;
          border-radius: 3px !important;
          font-size: 85% !important;
        }

        .pdf-preview pre code {
          background-color: transparent !important;
          padding: 0 !important;
        }

        .hljs {
          background: transparent !important;
        }
      `}</style>
    </section>
  );
};

export default MarkdownToPdfConverter;