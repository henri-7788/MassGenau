import React from 'react';
import Layout from '../components/Layout';
import StructuredData from '../components/StructuredData';
import Link from 'next/link';
import { Calendar, Clock, User, ArrowRight, FileText, BookOpen, Lightbulb } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: "Ultimate Guide: How to Convert Markdown to PDF in 2024",
    excerpt: "Complete guide to converting markdown files to PDF - from free online converters to advanced solutions. Includes practical examples, templates, and step-by-step tutorials.",
    category: "Complete Guide",
    readTime: "8 min read",
    date: "2024-01-15",
    author: "markdown2pdf.io Team",
    slug: "markdown-zu-pdf-konvertieren-ultimativer-guide-2024",
    featured: true
  },
  {
    id: 2,
    title: "Free Online Markdown to PDF Converter: Step-by-Step Tutorial 2024",
    excerpt: "Learn how to use our free online converter in seconds. No registration required, multiple templates, instant conversion, and professional results every time.",
    category: "Tutorial",
    readTime: "5 min read",
    date: "2024-01-15",
    author: "markdown2pdf.io Team",
    slug: "kostenloser-online-markdown-zu-pdf-converter-anleitung",
    featured: true
  },
  {
    id: 3,
    title: "Best Markdown to PDF Tools 2024: Complete Comparison",
    excerpt: "Comprehensive comparison of the top 10 markdown to PDF conversion tools. From online converters to command-line utilities - find the perfect solution for your needs.",
    category: "Comparison",
    readTime: "12 min read",
    date: "2024-01-15",
    author: "markdown2pdf.io Team",
    slug: "pdf-aus-markdown-erstellen-10-beste-tools-methoden-vergleich",
    featured: true
  },
  {
    id: 4,
    title: "Markdown Guide: From Basics to Advanced Techniques",
    excerpt: "Master markdown syntax with this complete guide. Learn everything from basic formatting to advanced features like tables, code blocks, and mathematical expressions.",
    category: "Learning",
    readTime: "10 min read",
    date: "2024-01-15",
    author: "markdown2pdf.io Team",
    slug: "markdown-guide-basics-bis-advanced",
    featured: false
  },
  {
    id: 5,
    title: "15 Pro Tips for Perfect PDF Documents from Markdown",
    excerpt: "Transform any markdown file into a professional PDF with these expert tips. Covers structure, styling, images, code highlighting, and quality control.",
    category: "Pro Tips",
    readTime: "9 min read",
    date: "2024-01-15",
    author: "markdown2pdf.io Team",
    slug: "profi-tipps-perfekte-pdf-dokumente",
    featured: false
  },
  {
    id: 6,
    title: "GitHub Flavored Markdown Guide 2024: Master GFM for Perfect READMEs",
    excerpt: "Complete guide to GitHub Flavored Markdown - tables, task lists, syntax highlighting, and PDF export. Perfect for READMEs and technical documentation.",
    category: "GitHub",
    readTime: "7 min read",
    date: "2024-01-15",
    author: "markdown2pdf.io Team",
    slug: "github-flavored-markdown-guide",
    featured: false
  },
  {
    id: 7,
    title: "Markdown Documentation Best Practices for Content Creators",
    excerpt: "Write professional markdown documentation - from content strategy to PDF export. Includes workflow tips, team collaboration, and automation tools.",
    category: "Best Practices",
    readTime: "8 min read",
    date: "2024-01-15",
    author: "markdown2pdf.io Team",
    slug: "dokumentation-best-practices-entwickler",
    featured: false
  }
];

const categories = ["Complete Guide", "Tutorial", "Comparison", "Learning", "Pro Tips", "GitHub", "Best Practices"];

export default function Blog() {
  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <Layout 
      title="Free Markdown to PDF Tutorials & Guides - Learn from Experts | markdown2pdf.io"
      description="Learn how to convert markdown to PDF with our free tutorials, tips, and guides. Perfect for bloggers, students, and content creators. No registration required."
      keywords="markdown to pdf tutorial, free markdown guides, convert markdown pdf tutorial, markdown pdf tips, learn markdown conversion"
    >
      <StructuredData 
        type="Article" 
        data={{
          headline: 'Free Markdown to PDF Tutorials & Guides',
          url: 'https://markdown2pdf.io/blog'
        }} 
      />
      
      {/* Header Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{backgroundColor: '#F8F9FA'}}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <BookOpen className="w-8 h-8" style={{color: '#193559'}} />
            </div>
            <h1 className="text-4xl font-bold mb-4" style={{color: '#2D3748'}}>
              Learn Markdown to PDF Conversion
            </h1>
            <p className="text-xl max-w-3xl mx-auto" style={{color: '#718096'}}>
              Free tutorials, tips, and guides for converting markdown to PDF. 
              Perfect for beginners and experts alike - no technical background required.
            </p>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button className="px-4 py-2 rounded-full text-sm font-medium transition-colors" 
                    style={{backgroundColor: '#C99412', color: 'white'}}>
              All Articles
            </button>
            {categories.map(category => (
              <button key={category} 
                      className="px-4 py-2 rounded-full text-sm font-medium border transition-colors hover:border-opacity-70"
                      style={{borderColor: '#C99412', color: '#C99412'}}>
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center space-x-2 mb-8">
            <Lightbulb className="w-6 h-6" style={{color: '#C99412'}} />
            <h2 className="text-2xl font-semibold" style={{color: '#2D3748'}}>
              Essential Guides
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {featuredPosts.map(post => (
              <article key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="px-3 py-1 rounded-full text-sm font-medium" 
                          style={{backgroundColor: '#C99412', color: 'white'}}>
                      {post.category}
                    </span>
                    <span className="inline-block px-2 py-1 rounded text-xs font-medium" 
                          style={{backgroundColor: '#f4f7fa', color: '#193559'}}>
                      Featured
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3" style={{color: '#2D3748'}}>
                    <Link href={`/blog/${post.slug}`} className="hover:opacity-80 transition-opacity">
                      {post.title}
                    </Link>
                  </h3>
                  
                  <p style={{color: '#718096'}} className="mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm" style={{color: '#718096'}}>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(post.date).toLocaleDateString('de-DE')}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    
                    <Link href={`/blog/${post.slug}`} 
                          className="inline-flex items-center space-x-1 text-sm font-medium hover:opacity-80 transition-opacity"
                          style={{color: '#C99412'}}>
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{backgroundColor: '#F8F9FA'}}>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center space-x-2 mb-8">
            <FileText className="w-6 h-6" style={{color: '#C99412'}} />
            <h2 className="text-2xl font-semibold" style={{color: '#2D3748'}}>
              More Articles
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {regularPosts.map(post => (
              <article key={post.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-medium" 
                          style={{backgroundColor: '#f4f7fa', color: '#193559'}}>
                      {post.category}
                    </span>
                    <span className="text-xs" style={{color: '#718096'}}>
                      {new Date(post.date).toLocaleDateString('de-DE')}
                    </span>
                  </div>
                  
                  <h3 className="font-bold mb-3 text-lg leading-tight" style={{color: '#2D3748'}}>
                    <Link href={`/blog/${post.slug}`} className="hover:opacity-80 transition-opacity">
                      {post.title}
                    </Link>
                  </h3>
                  
                  <p style={{color: '#718096'}} className="text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1 text-xs" style={{color: '#718096'}}>
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                    
                    <Link href={`/blog/${post.slug}`} 
                          className="inline-flex items-center space-x-1 text-xs font-medium hover:opacity-80 transition-opacity"
                          style={{color: '#C99412'}}>
                      <span>Read</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="px-8 py-4 rounded-xl font-medium text-white transition-all duration-300 shadow-lg hover:shadow-xl"
                    style={{backgroundColor: '#C99412'}}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#b8830e'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#C99412'}>
Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* Converter CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br rounded-2xl shadow-lg p-8 md:p-12 text-center text-white" style={{background: 'linear-gradient(135deg, #193559 0%, #C99412 100%)'}}>
            <h2 className="text-3xl font-bold mb-4">
              Ready to Convert Your Markdown to PDF?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Try our free online converter with professional templates - no registration required, instant results in your browser.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/" className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl bg-white text-gray-900 hover:bg-gray-100">
                <FileText className="w-5 h-5 mr-2" />
                Start Converting Free
              </Link>
              <Link href="/features" className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-medium transition-all duration-300 border-2 border-white text-white hover:bg-white hover:text-gray-900">
                View All Features
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}