import puppeteer from 'puppeteer';

// PDF Templates/Styles
const getTemplateCSS = (template) => {
  const templates = {
    github: `
      <style>
        @page {
          margin: 1in;
          size: A4;
        }
        
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          line-height: 1.6;
          color: #24292e;
          max-width: none;
          margin: 0;
          padding: 0;
        }
        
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
          line-height: 1.45;
          margin-bottom: 16px;
        }
        
        pre code {
          background-color: transparent;
          border: 0;
          padding: 0;
          font-size: 100%;
        }
        
        blockquote {
          border-left: 4px solid #dfe2e5;
          padding: 0 16px;
          color: #6a737d;
          margin: 0 0 16px 0;
        }
        
        ul, ol {
          margin-bottom: 16px;
          padding-left: 2em;
        }
        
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
        
        a {
          color: #0366d6;
          text-decoration: none;
        }
        
        a:hover {
          text-decoration: underline;
        }
        
        strong { font-weight: 600; }
        em { font-style: italic; }
      </style>
    `,
    
    clean: `
      <style>
        @page {
          margin: 1.2in;
          size: A4;
        }
        
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Inter', system-ui, sans-serif;
          line-height: 1.7;
          color: #1f2937;
          font-size: 16px;
          max-width: none;
          margin: 0;
          padding: 0;
        }
        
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
        h4 { font-size: 1.25em; }
        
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
        
        pre code {
          background-color: transparent;
          padding: 0;
          color: #374151;
        }
        
        blockquote {
          border-left: 4px solid #3b82f6;
          padding: 0 1.5em;
          color: #4b5563;
          margin: 1.5em 0;
          font-style: italic;
        }
        
        ul, ol {
          margin-bottom: 1.5em;
          padding-left: 2em;
        }
        
        li { margin-bottom: 0.5em; }
        
        a {
          color: #3b82f6;
          text-decoration: none;
          border-bottom: 1px solid #3b82f6;
        }
        
        strong { font-weight: 700; color: #111827; }
        em { font-style: italic; color: #4b5563; }
      </style>
    `,
    
    academic: `
      <style>
        @page {
          margin: 1in;
          size: A4;
        }
        
        body {
          font-family: 'Times New Roman', Times, serif;
          line-height: 1.8;
          color: #000;
          font-size: 12pt;
          text-align: justify;
          max-width: none;
          margin: 0;
          padding: 0;
        }
        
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
        h4 { font-size: 12pt; }
        
        p { 
          margin-bottom: 12pt;
          text-indent: 0;
          orphans: 2;
          widows: 2;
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
          page-break-inside: avoid;
        }
        
        blockquote {
          margin: 12pt 24pt;
          padding: 0 12pt;
          border-left: 2pt solid #ccc;
          font-style: italic;
        }
        
        ul, ol {
          margin-bottom: 12pt;
          padding-left: 24pt;
        }
        
        li { margin-bottom: 6pt; }
        
        table {
          border-collapse: collapse;
          margin: 12pt 0;
          width: 100%;
          page-break-inside: avoid;
        }
        
        table th, table td {
          border: 1pt solid #000;
          padding: 6pt;
          font-size: 11pt;
        }
        
        table th {
          background-color: #f0f0f0;
          font-weight: bold;
          text-align: center;
        }
        
        a {
          color: #000;
          text-decoration: underline;
        }
        
        strong { font-weight: bold; }
        em { font-style: italic; }
      </style>
    `,
    
    business: `
      <style>
        @page {
          margin: 1in;
          size: A4;
        }
        
        body {
          font-family: 'Calibri', 'Arial', sans-serif;
          line-height: 1.5;
          color: #2c3e50;
          font-size: 11pt;
          max-width: none;
          margin: 0;
          padding: 0;
        }
        
        h1, h2, h3, h4, h5, h6 {
          font-weight: 600;
          line-height: 1.2;
          margin-top: 24pt;
          margin-bottom: 12pt;
          color: #2c3e50;
        }
        
        h1 { 
          font-size: 20pt; 
          color: #34495e;
          border-bottom: 2pt solid #3498db;
          padding-bottom: 6pt;
          margin-top: 0;
        }
        h2 { 
          font-size: 16pt; 
          color: #34495e;
          border-bottom: 1pt solid #bdc3c7;
          padding-bottom: 3pt;
        }
        h3 { font-size: 14pt; color: #34495e; }
        h4 { font-size: 12pt; color: #34495e; }
        
        p { margin-bottom: 12pt; }
        
        code {
          background-color: #ecf0f1;
          padding: 2pt 4pt;
          border-radius: 3pt;
          font-family: 'Consolas', monospace;
          font-size: 9pt;
          color: #e74c3c;
        }
        
        pre {
          background-color: #2c3e50;
          color: #ecf0f1;
          border-radius: 6pt;
          padding: 12pt;
          margin: 12pt 0;
          font-family: 'Consolas', monospace;
          font-size: 9pt;
          overflow: auto;
        }
        
        pre code {
          background-color: transparent;
          color: #ecf0f1;
          padding: 0;
        }
        
        blockquote {
          border-left: 4pt solid #3498db;
          padding: 6pt 12pt;
          background-color: #f8f9fa;
          color: #5a6c7d;
          margin: 12pt 0;
          font-style: italic;
        }
        
        ul, ol {
          margin-bottom: 12pt;
          padding-left: 20pt;
        }
        
        li { margin-bottom: 3pt; }
        
        table {
          border-collapse: collapse;
          width: 100%;
          margin: 12pt 0;
          border: 1pt solid #bdc3c7;
        }
        
        table th, table td {
          border: 1pt solid #bdc3c7;
          padding: 8pt 12pt;
          font-size: 10pt;
        }
        
        table th {
          background-color: #34495e;
          color: #ecf0f1;
          font-weight: 600;
          text-align: left;
        }
        
        table tr:nth-child(even) {
          background-color: #f8f9fa;
        }
        
        a {
          color: #3498db;
          text-decoration: none;
        }
        
        a:hover {
          text-decoration: underline;
        }
        
        strong { font-weight: 600; color: #2c3e50; }
        em { font-style: italic; color: #5a6c7d; }
      </style>
    `
  };
  
  return templates[template] || templates.github;
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { html, template = 'github', filename = 'document' } = req.body;

  if (!html) {
    return res.status(400).json({ error: 'HTML content is required' });
  }

  let browser = null;

  try {
    // Launch Puppeteer
    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--disable-gpu'
      ]
    });

    const page = await browser.newPage();

    // Create complete HTML document with template styling
    const fullHTML = `
      <!DOCTYPE html>
      <html lang="de">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${filename}</title>
        ${getTemplateCSS(template)}
      </head>
      <body>
        <div class="content">
          ${html}
        </div>
      </body>
      </html>
    `;

    // Set content and generate PDF
    await page.setContent(fullHTML, { waitUntil: 'networkidle0' });

    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '0.5in',
        right: '0.5in',
        bottom: '0.5in',
        left: '0.5in'
      }
    });

    await browser.close();

    // Set response headers for PDF download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}-${Date.now()}.pdf"`);
    res.setHeader('Content-Length', pdf.length);

    // Send PDF buffer
    res.send(pdf);

  } catch (error) {
    console.error('PDF generation error:', error);
    
    if (browser) {
      await browser.close();
    }

    res.status(500).json({ 
      error: 'PDF generation failed',
      message: error.message 
    });
  }
}