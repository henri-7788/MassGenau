import React from 'react';
import Layout from '../components/Layout';
import MarkdownToPdfConverter from '../components/MarkdownToPdfConverter';
import FeaturesSection from '../components/FeaturesSection';
import FAQSection from '../components/FAQSection';
import StructuredData from '../components/StructuredData';

export default function Home() {

  return (
    <Layout 
      title="Free Markdown to PDF Converter Online - No Registration Required"
      description="Convert your markdown files to PDF instantly. Free online tool, no registration required, secure conversion in your browser. Perfect for bloggers, students, and content creators."
      keywords="markdown to pdf converter free, convert markdown to pdf online, free markdown to pdf, no registration markdown converter, instant markdown to pdf, secure markdown converter"
    >
      <StructuredData type="SoftwareApplication" />
      <StructuredData type="FAQPage" />
      
      {/* Converter als Hero Section - Das IST die App! */}
      <MarkdownToPdfConverter />
      
      {/* Features Section */}
      <FeaturesSection />
      
      {/* FAQ Section */}
      <FAQSection />
    </Layout>
  );
}
