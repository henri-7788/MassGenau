import React from 'react';
import { 
  Zap, 
  Shield, 
  Smartphone, 
  Globe, 
  Download, 
  FileText,
  Code,
  Users,
  Star,
  CheckCircle
} from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, highlight }) => (
  <div className={`relative p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group ${
    highlight ? 'ring-2 bg-primary-50' : ''
  }`}>
    {highlight && (
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
        <span className="text-white px-4 py-1 rounded-full text-sm font-medium" style={{backgroundColor: '#C99412'}}>
          Beliebt
        </span>
      </div>
    )}
    <div className="text-center">
      <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center ${
        highlight ? '' : ''
      } group-hover:scale-110 transition-transform duration-300`} style={{backgroundColor: highlight ? '#C99412' : '#e8eff6'}}>
        <Icon className={`w-8 h-8 ${highlight ? 'text-white' : ''}`} style={{color: highlight ? 'white' : '#193559'}} />
      </div>
      <h3 className="text-xl font-semibold mb-4" style={{color: '#2D3748'}}>
        {title}
      </h3>
      <p className="leading-relaxed" style={{color: '#718096'}}>
        {description}
      </p>
    </div>
  </div>
);

const FeaturesSection = () => {
  const features = [
    {
      icon: Zap,
      title: 'Instant Conversion',
      description: 'Convert your markdown files to PDF in seconds. No waiting, no processing time - see your results instantly!',
      highlight: true
    },
    {
      icon: Shield,
      title: 'Completely Secure',
      description: 'Your files never leave your browser. All conversion happens locally for maximum security and privacy. No data stored on our servers.'
    },
    {
      icon: Globe,
      title: 'Works Everywhere',
      description: 'Browser-based tool that works on any device - Windows, Mac, Linux, iOS, Android. No software installation required.'
    },
    {
      icon: FileText,
      title: 'Perfect Formatting',
      description: 'Professional PDF output with proper typography, spacing, and layout. Supports tables, code blocks, images, and more.'
    },
    {
      icon: Smartphone,
      title: 'Mobile Friendly',
      description: 'Convert markdown on-the-go! Our responsive design works perfectly on phones and tablets for maximum convenience.'
    },
    {
      icon: Download,
      title: 'No Registration Required',
      description: 'Start converting immediately - no account needed, no email verification, no personal information required. Just upload and convert!'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Happy Users' },
    { number: '500K+', label: 'Files Converted' },
    { number: '4.9/5', label: 'User Rating' },
    { number: '100%', label: 'Free Forever' }
  ];

  return (
    <section id="features" className="py-20" style={{backgroundColor: '#F8F9FA'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-6" style={{backgroundColor: '#e8eff6', color: '#193559'}}>
            <Star className="w-4 h-4 mr-2" />
            Why Choose markdown2pdf.io?
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6" style={{color: '#2D3748'}}>
            The Best Free Markdown
            <br />
            <span style={{color: '#193559'}}>to PDF Converter</span>
          </h2>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed" style={{color: '#718096'}}>
            Perfect for bloggers, students, content creators, and professionals who want to create beautiful PDFs from markdown. 
            Simple, fast, and completely free.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold mb-2" style={{color: '#193559'}}>
                {stat.number}
              </div>
              <div className="font-medium" style={{color: '#718096'}}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>

        {/* Additional Features */}
        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Content */}
            <div>
              <h3 className="text-3xl font-bold mb-6" style={{color: '#2D3748'}}>
                Even More Great Features
              </h3>
              <div className="space-y-4">
                {                [
                  'Live preview while editing',
                  'Drag & drop for markdown files',
                  'Multiple professional PDF styles',
                  'Works with any markdown content',
                  'Syntax highlighting for code blocks',
                  'Perfect for mobile devices',
                  'No file size limits',
                  'Always completely free'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span style={{color: '#2D3748'}}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Visual */}
            <div className="relative">
           
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold mb-4" style={{color: '#2D3748'}}>
            Ready to Convert Your First File?
          </h3>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{color: '#718096'}}>
            Try markdown2pdf.io now and experience the easiest way to convert 
            markdown to professional PDFs - no registration required!
          </p>
          <a href="#converter" className="inline-block text-lg px-8 py-4 text-white font-medium rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95" style={{backgroundColor: '#C99412'}} onMouseOver={(e) => e.target.style.backgroundColor = '#b8830e'} onMouseOut={(e) => e.target.style.backgroundColor = '#C99412'}>
            Start Converting Now - It&apos;s Free!
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;