import React from 'react';
import Layout from '../components/Layout';
import StructuredData from '../components/StructuredData';
import Link from 'next/link';
import { FileText, Code, Image, List, Quote } from 'lucide-react';

export default function Examples() {
  return (
    <Layout 
      title="Markdown to PDF Examples - See Live Conversions | markdown2pdf.io"
      description="See real examples of markdown to PDF conversions. From simple text to complex documents with tables, code blocks, and images. Try our free converter now."
      keywords="markdown to pdf examples, markdown pdf samples, convert markdown examples, markdown to pdf demo, markdown formatting examples"
      canonical="https://markdown2pdf.io/examples"
    >
      <StructuredData 
        type="Article" 
        data={{
          headline: 'Markdown to PDF Examples - See Live Conversions',
          url: 'https://markdown2pdf.io/examples'
        }} 
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-blue-100 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Markdown to PDF Examples
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            See how our free converter transforms markdown into beautiful PDFs. 
            From simple text to complex documents with perfect formatting.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">
              ✅ Perfect Formatting
            </span>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
              ✅ Professional Quality
            </span>
            <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
              ✅ All Markdown Features
            </span>
          </div>
        </div>
      </section>

      {/* Example Categories */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              See What You Can Create
            </h2>
            <p className="text-lg text-gray-600">
              Real examples of markdown documents converted to professional PDFs
            </p>
          </div>

          {/* Simple Document Example */}
          <div className="mb-16 bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b">
              <div className="flex items-center space-x-3">
                <FileText className="w-6 h-6 text-blue-500" />
                <h3 className="text-xl font-semibold">Simple Document</h3>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Beginner Friendly</span>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-6">
                <h4 className="font-semibold mb-3 text-gray-700">Markdown Input:</h4>
                <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
{`# My First Document

Welcome to **markdown2pdf.io**!

## Why Use Markdown?

Markdown is *simple* and *powerful*:

1. Easy to write
2. Easy to read  
3. Converts beautifully

> "Simplicity is the ultimate sophistication"

Visit [our website](https://markdown2pdf.io) to try it!`}
                </pre>
              </div>
              <div className="p-6 bg-gray-50">
                <h4 className="font-semibold mb-3 text-gray-700">PDF Output Preview:</h4>
                <div className="bg-white p-4 rounded border shadow-inner text-sm">
                  <h1 className="text-2xl font-bold mb-4">My First Document</h1>
                  <p className="mb-4">Welcome to <strong>markdown2pdf.io</strong>!</p>
                  <h2 className="text-xl font-semibold mb-3">Why Use Markdown?</h2>
                  <p className="mb-3">Markdown is <em>simple</em> and <em>powerful</em>:</p>
                  <ol className="mb-4 ml-6">
                    <li>Easy to write</li>
                    <li>Easy to read</li>
                    <li>Converts beautifully</li>
                  </ol>
                  <blockquote className="border-l-4 border-gray-300 pl-4 italic mb-4">
                    &quot;Simplicity is the ultimate sophistication&quot;
                  </blockquote>
                  <p>Visit <a href="#" className="text-blue-600 underline">our website</a> to try it!</p>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Documentation Example */}
          <div className="mb-16 bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b">
              <div className="flex items-center space-x-3">
                <Code className="w-6 h-6 text-purple-500" />
                <h3 className="text-xl font-semibold">Technical Documentation</h3>
                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">Code Blocks</span>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-6">
                <h4 className="font-semibold mb-3 text-gray-700">Markdown Input:</h4>
                <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
{`# API Documentation

## Installation

\`\`\`bash
npm install markdown2pdf
\`\`\`

## Usage

\`\`\`javascript
const converter = require('markdown2pdf');

converter.convert('input.md', 'output.pdf');
\`\`\`

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| \`input\` | string | Source file |
| \`output\` | string | Target file |

### Important Note

> Always validate your \`input\` parameter!`}
                </pre>
              </div>
              <div className="p-6 bg-gray-50">
                <h4 className="font-semibold mb-3 text-gray-700">PDF Output Preview:</h4>
                <div className="bg-white p-4 rounded border shadow-inner text-sm">
                  <h1 className="text-2xl font-bold mb-4">API Documentation</h1>
                  <h2 className="text-xl font-semibold mb-3">Installation</h2>
                  <div className="bg-gray-900 text-green-400 p-3 rounded mb-4 font-mono text-xs">
                    npm install markdown2pdf
                  </div>
                  <h2 className="text-xl font-semibold mb-3">Usage</h2>
                  <div className="bg-gray-900 text-white p-3 rounded mb-4 font-mono text-xs">
                    <span className="text-blue-400">const</span> converter = <span className="text-yellow-400">require</span>(<span className="text-green-400">&apos;markdown2pdf&apos;</span>);
                    <br/><br/>
                    converter.convert(<span className="text-green-400">&apos;input.md&apos;</span>, <span className="text-green-400">&apos;output.pdf&apos;</span>);
                  </div>
                  <h2 className="text-xl font-semibold mb-3">Parameters</h2>
                  <table className="w-full border-collapse border border-gray-300 mb-4 text-xs">
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 p-2 text-left">Parameter</th>
                      <th className="border border-gray-300 p-2 text-left">Type</th>
                      <th className="border border-gray-300 p-2 text-left">Description</th>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 p-2 font-mono">input</td>
                      <td className="border border-gray-300 p-2">string</td>
                      <td className="border border-gray-300 p-2">Source file</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 p-2 font-mono">output</td>
                      <td className="border border-gray-300 p-2">string</td>
                      <td className="border border-gray-300 p-2">Target file</td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Blog Post Example */}
          <div className="mb-16 bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b">
              <div className="flex items-center space-x-3">
                <Quote className="w-6 h-6 text-orange-500" />
                <h3 className="text-xl font-semibold">Blog Post / Article</h3>
                <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded">Content Creator</span>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-6">
                <h4 className="font-semibold mb-3 text-gray-700">Markdown Input:</h4>
                <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
{`# 10 Tips for Better Writing

*Published on March 15, 2024*

Writing well is a **superpower** in today's digital world. Here are my top tips:

## The Basics

### 1. Keep It Simple
- Use short sentences
- Avoid jargon
- Write like you talk

### 2. Tell Stories
People remember stories better than facts.

> "The best stories are the ones that 
> connect with people emotionally."

## Advanced Techniques

| Technique | Impact | Difficulty |
|-----------|--------|------------|
| Storytelling | High | Medium |
| Data visualization | High | High |
| Analogies | Medium | Low |

---

**Ready to improve your writing?** 
Start with these tips today!`}
                </pre>
              </div>
              <div className="p-6 bg-gray-50">
                <h4 className="font-semibold mb-3 text-gray-700">PDF Output Preview:</h4>
                <div className="bg-white p-4 rounded border shadow-inner text-sm">
                  <h1 className="text-2xl font-bold mb-2">10 Tips for Better Writing</h1>
                  <p className="text-gray-600 italic mb-4">Published on March 15, 2024</p>
                  <p className="mb-4">Writing well is a <strong>superpower</strong> in today&apos;s digital world. Here are my top tips:</p>
                  <h2 className="text-xl font-semibold mb-3">The Basics</h2>
                  <h3 className="text-lg font-semibold mb-2">1. Keep It Simple</h3>
                  <ul className="mb-3 ml-6 list-disc">
                    <li>Use short sentences</li>
                    <li>Avoid jargon</li>
                    <li>Write like you talk</li>
                  </ul>
                  <h3 className="text-lg font-semibold mb-2">2. Tell Stories</h3>
                  <p className="mb-3">People remember stories better than facts.</p>
                  <blockquote className="border-l-4 border-gray-300 pl-4 italic mb-4 text-gray-700">
                    &quot;The best stories are the ones that connect with people emotionally.&quot;
                  </blockquote>
                </div>
              </div>
            </div>
          </div>

          {/* Meeting Notes Example */}
          <div className="mb-16 bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b">
              <div className="flex items-center space-x-3">
                <List className="w-6 h-6 text-green-500" />
                <h3 className="text-xl font-semibold">Meeting Notes</h3>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Business Use</span>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-6">
                <h4 className="font-semibold mb-3 text-gray-700">Markdown Input:</h4>
                <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
{`# Team Meeting Notes
**Date:** March 15, 2024  
**Attendees:** Alice, Bob, Carol

## Agenda
1. Project status update
2. Budget review
3. Next steps

## Discussion

### Project Status ✅
- [x] Design phase complete
- [x] Development 80% done
- [ ] Testing phase pending

### Budget Review 💰
Current spend: **$15,000** / $20,000

### Action Items
| Task | Owner | Due Date |
|------|-------|----------|
| Testing | Alice | March 20 |
| Documentation | Bob | March 22 |
| Deployment | Carol | March 25 |

## Next Meeting
📅 **March 22, 2024 at 2:00 PM**

---
*Meeting notes by markdown2pdf.io*`}
                </pre>
              </div>
              <div className="p-6 bg-gray-50">
                <h4 className="font-semibold mb-3 text-gray-700">PDF Output Preview:</h4>
                <div className="bg-white p-4 rounded border shadow-inner text-sm">
                  <h1 className="text-2xl font-bold mb-4">Team Meeting Notes</h1>
                  <p className="mb-2"><strong>Date:</strong> March 15, 2024</p>
                  <p className="mb-4"><strong>Attendees:</strong> Alice, Bob, Carol</p>
                  <h2 className="text-xl font-semibold mb-3">Agenda</h2>
                  <ol className="mb-4 ml-6">
                    <li>Project status update</li>
                    <li>Budget review</li>
                    <li>Next steps</li>
                  </ol>
                  <h2 className="text-xl font-semibold mb-3">Discussion</h2>
                  <h3 className="text-lg font-semibold mb-2">Project Status ✅</h3>
                  <ul className="mb-3 ml-6 list-none">
                    <li>✅ Design phase complete</li>
                    <li>✅ Development 80% done</li>
                    <li>⬜ Testing phase pending</li>
                  </ul>
                  <h3 className="text-lg font-semibold mb-2">Budget Review 💰</h3>
                  <p className="mb-4">Current spend: <strong>$15,000</strong> / $20,000</p>
                  <hr className="my-4" />
                  <p className="italic text-center">Meeting notes by markdown2pdf.io</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Tips */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Pro Tips for Better PDFs
            </h2>
            <p className="text-lg text-gray-600">
              Get the most out of your markdown to PDF conversions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg mb-3 text-blue-600">📝 Formatting Tips</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Use consistent heading levels (H1 → H2 → H3)</li>
                <li>• Add blank lines between sections</li>
                <li>• Use tables for structured data</li>
                <li>• Include horizontal rules for breaks</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg mb-3 text-green-600">🎨 Visual Appeal</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Use emojis sparingly for emphasis</li>
                <li>• Bold important terms and phrases</li>
                <li>• Use blockquotes for callouts</li>
                <li>• Structure content with lists and tables</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg mb-3 text-purple-600">⚡ Performance</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Keep documents under 10MB for best results</li>
                <li>• Optimize images before including them</li>
                <li>• Use external links instead of embedding</li>
                <li>• Test formatting with preview mode</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg mb-3 text-orange-600">🔧 Advanced Features</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Use GitHub Flavored Markdown syntax</li>
                <li>• Include syntax-highlighted code blocks</li>
                <li>• Create task lists with checkboxes</li>
                <li>• Add metadata with front matter</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-green-500 to-blue-600 py-16 px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            Try These Examples Yourself!
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Copy any example above and convert it to PDF instantly - completely free
          </p>
          <Link 
            href="/"
            className="inline-block bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Convert Your Markdown Now
          </Link>
          <p className="mt-4 opacity-75">
            No registration required • Free forever • Secure conversion
          </p>
        </div>
      </section>
    </Layout>
  );
}