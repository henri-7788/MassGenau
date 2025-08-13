import React from 'react';
import Layout from '../components/Layout';
import StructuredData from '../components/StructuredData';
import Link from 'next/link';
import { FileText, Upload, Download, Shield, Clock, Zap } from 'lucide-react';

export default function HowItWorks() {
  return (
    <Layout 
      title="How to Convert Markdown to PDF in 3 Simple Steps - markdown2pdf.io"
      description="Learn how to convert markdown to PDF in just 3 easy steps. No registration required, completely free, and works in your browser. Perfect for beginners."
      keywords="how to convert markdown to pdf, markdown to pdf steps, convert md to pdf tutorial, free markdown converter tutorial, markdown pdf conversion guide"
      canonical="https://markdown2pdf.io/how-it-works"
    >
      <StructuredData type="HowTo" />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            How to Convert Markdown to PDF
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Convert your markdown files to professional PDFs in just 3 simple steps. 
            No registration required, completely free, and secure.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">
              ✅ No Registration
            </span>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
              ✅ Completely Free
            </span>
            <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
              ✅ Instant Results
            </span>
          </div>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              3 Simple Steps to Convert Markdown to PDF
            </h2>
            <p className="text-lg text-gray-600">
              Our free markdown to PDF converter makes it incredibly easy
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center p-6 rounded-lg bg-white shadow-lg">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-white" />
              </div>
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Upload or Paste</h3>
              <p className="text-gray-600 mb-4">
                Upload your .md file or simply paste your markdown text into our editor. 
                Supports GitHub Flavored Markdown, tables, code blocks, and more.
              </p>
              <div className="bg-gray-50 p-3 rounded text-sm text-left">
                <code># My Document<br/>This is **bold** text</code>
              </div>
            </div>

            {/* Step 2 */}
            <div className="text-center p-6 rounded-lg bg-white shadow-lg">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Instant Conversion</h3>
              <p className="text-gray-600 mb-4">
                Our tool automatically converts your markdown to a beautiful PDF. 
                No waiting, no processing time - see your PDF preview instantly!
              </p>
              <div className="bg-green-50 p-3 rounded text-sm">
                <span className="text-green-600">⚡ Converting... Done in 0.2s</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="text-center p-6 rounded-lg bg-white shadow-lg">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="w-8 h-8 text-white" />
              </div>
              <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Download PDF</h3>
              <p className="text-gray-600 mb-4">
                Click the download button to get your professionally formatted PDF. 
                Perfect formatting, clean layout, ready to share or print.
              </p>
              <div className="bg-purple-50 p-3 rounded text-sm">
                <span className="text-purple-600">📄 Professional PDF Ready!</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Tool */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose markdown2pdf.io?
            </h2>
            <p className="text-lg text-gray-600">
              The best free markdown to PDF converter with unmatched features
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <Shield className="w-8 h-8 text-blue-500 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-2">100% Secure & Private</h3>
                <p className="text-gray-600">
                  Your files never leave your browser. All conversion happens locally for maximum security and privacy.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Clock className="w-8 h-8 text-green-500 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Lightning Fast</h3>
                <p className="text-gray-600">
                  Instant conversion - no waiting in queues or slow processing. Get your PDF in milliseconds.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <FileText className="w-8 h-8 text-purple-500 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Professional Quality</h3>
                <p className="text-gray-600">
                  Beautiful formatting with proper typography, spacing, and layout. Perfect for sharing and printing.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Zap className="w-8 h-8 text-orange-500 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-2">No Limits</h3>
                <p className="text-gray-600">
                  Convert unlimited files, any size, as many times as you want. Completely free forever.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common Use Cases */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Perfect For Every Use Case
            </h2>
            <p className="text-lg text-gray-600">
              See how different people use our markdown to PDF converter
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg mb-3 text-blue-600">👩‍💻 Content Creators & Bloggers</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Convert blog posts to PDFs for offline reading</li>
                <li>• Create downloadable guides and resources</li>
                <li>• Share articles in a professional format</li>
                <li>• Archive content for backup</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg mb-3 text-green-600">🎓 Students & Educators</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Convert study notes to PDF format</li>
                <li>• Create assignment submissions</li>
                <li>• Share course materials</li>
                <li>• Format research papers</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg mb-3 text-purple-600">💼 Business & Professionals</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Create professional reports</li>
                <li>• Convert README files to PDFs</li>
                <li>• Share documentation with clients</li>
                <li>• Format proposals and presentations</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg mb-3 text-orange-600">🏠 Personal Use</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Convert personal notes to PDF</li>
                <li>• Create recipe collections</li>
                <li>• Format travel itineraries</li>
                <li>• Archive important information</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-500 to-purple-600 py-16 px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Convert Your Markdown to PDF?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users who trust our free markdown to PDF converter
          </p>
          <Link 
            href="/"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Start Converting Now - It&apos;s Free!
          </Link>
        </div>
      </section>
    </Layout>
  );
}