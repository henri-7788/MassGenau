import React from 'react';
import Layout from '../components/Layout';
import FeaturesSection from '../components/FeaturesSection';
import FAQSection from '../components/FAQSection';

export default function Features() {
  return (
    <Layout 
      title="Features - markdown2pdf.io"
      description="Entdecken Sie alle Features von markdown2pdf.io: Blitzschnelle Konvertierung, Datenschutz, professionelle Templates und mehr."
    >
      <FeaturesSection />
      <FAQSection />
    </Layout>
  );
}