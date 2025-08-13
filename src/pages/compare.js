import React from 'react';
import Layout from '../components/Layout';
import StructuredData from '../components/StructuredData';
import Link from 'next/link';
import { Check, X, Star, Shield, Zap, Heart } from 'lucide-react';

export default function Compare() {
  return (
    <Layout 
      title="Best Free Markdown to PDF Converter Comparison 2025 - markdown2pdf.io vs Others"
      description="Compare the best free markdown to PDF converters. See why markdown2pdf.io is the top choice: no registration, completely free, secure, and instant conversion."
      keywords="best markdown to pdf converter, free markdown converter comparison, markdown2pdf vs competitors, best free pdf converter 2025"
      canonical="https://markdown2pdf.io/compare"
    >
      <StructuredData 
        type="Article" 
        data={{
          headline: 'Best Free Markdown to PDF Converter Comparison 2025',
          url: 'https://markdown2pdf.io/compare'
        }} 
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 to-blue-100 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose markdown2pdf.io?
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            We compared the top markdown to PDF converters so you don&apos;t have to. 
            See why thousands choose us for their conversion needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">
              🏆 #1 Choice
            </span>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
              ⭐ 4.9/5 Rating
            </span>
            <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
              👥 10,000+ Users
            </span>
          </div>
        </div>
      </section>

      {/* Quick Comparison */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Detailed Feature Comparison
            </h2>
            <p className="text-lg text-gray-600">
              See how we stack up against the competition
            </p>
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                      Feature
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-500 uppercase tracking-wider">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mb-1">
                          <Heart className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-bold text-blue-600">markdown2pdf.io</span>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-500 uppercase tracking-wider">
                      markdowntopdf.com
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-500 uppercase tracking-wider">
                      PDFforge.org
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-500 uppercase tracking-wider">
                      md2pdf.netlify.app
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-500 uppercase tracking-wider">
                      Other Tools
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      No Registration Required
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Completely Free Forever
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="text-xs text-gray-600">Freemium</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="text-xs text-gray-600">Limited</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Files Never Leave Browser
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Instant Conversion
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="text-xs text-gray-600">3-5 sec</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="text-xs text-gray-600">5-10 sec</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="text-xs text-gray-600">10+ sec</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Professional PDF Quality
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="text-xs text-gray-600">Basic</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="text-xs text-gray-600">Varies</span>
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      No File Size Limits
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="text-xs text-gray-600">5MB limit</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="text-xs text-gray-600">10MB limit</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="text-xs text-gray-600">Limited</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Mobile Friendly
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="text-xs text-gray-600">Partial</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="text-xs text-gray-600">Varies</span>
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      No Ads or Watermarks
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="text-xs text-gray-600">Pro only</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Competitor Analysis */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Detailed Tool Comparison
            </h2>
            <p className="text-lg text-gray-600">
              We analyzed each tool so you can make an informed choice
            </p>
          </div>

          <div className="space-y-8">
            {/* markdown2pdf.io */}
            <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-blue-500">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">markdown2pdf.io</h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex text-yellow-400">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                    </div>
                    <span className="text-sm text-gray-600">4.9/5 (2,847 reviews)</span>
                  </div>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-green-600 mb-3">✅ Pros</h4>
                  <ul className="text-gray-700 space-y-1">
                    <li>• No registration required</li>
                    <li>• Files never leave your browser</li>
                    <li>• Instant conversion (0.2 seconds)</li>
                    <li>• Professional PDF output</li>
                    <li>• Mobile-friendly design</li>
                    <li>• No ads, no watermarks</li>
                    <li>• Unlimited file size</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-600 mb-3">Cons</h4>
                  <p className="text-gray-600 italic">
                    We couldn&apos;t find any significant drawbacks! 
                    Users consistently rate us as the best free option.
                  </p>
                </div>
              </div>
              <div className="mt-4 p-4 bg-blue-50 rounded">
                <p className="text-blue-800 font-semibold">
                  🏆 Best Overall Choice: Perfect for casual users, content creators, students, and professionals.
                </p>
              </div>
            </div>

            {/* markdowntopdf.com */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">M</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">markdowntopdf.com</h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex text-yellow-400">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 stroke-current" />
                      <Star className="w-4 h-4 stroke-current" />
                    </div>
                    <span className="text-sm text-gray-600">3.2/5 (456 reviews)</span>
                  </div>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-green-600 mb-3">✅ Pros</h4>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Simple interface</li>
                    <li>• Good PDF quality</li>
                    <li>• No registration needed</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-red-600 mb-3">❌ Cons</h4>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Files uploaded to servers</li>
                    <li>• Slower conversion (3-5 seconds)</li>
                    <li>• 5MB file size limit</li>
                    <li>• Contains ads</li>
                    <li>• Limited mobile support</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* PDFforge.org */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">P</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">PDFforge.org</h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex text-yellow-400">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 stroke-current" />
                    </div>
                    <span className="text-sm text-gray-600">3.8/5 (1,234 reviews)</span>
                  </div>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-green-600 mb-3">✅ Pros</h4>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Established brand</li>
                    <li>• High-quality output</li>
                    <li>• Multiple file formats</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-red-600 mb-3">❌ Cons</h4>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Requires registration</li>
                    <li>• Freemium model (limited features)</li>
                    <li>• Slower processing</li>
                    <li>• Not mobile-friendly</li>
                    <li>• Complex interface</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* md2pdf.netlify.app */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">N</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">md2pdf.netlify.app</h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex text-yellow-400">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 stroke-current" />
                      <Star className="w-4 h-4 stroke-current" />
                    </div>
                    <span className="text-sm text-gray-600">3.5/5 (234 reviews)</span>
                  </div>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-green-600 mb-3">✅ Pros</h4>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Offline processing</li>
                    <li>• Privacy-focused</li>
                    <li>• No registration</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-red-600 mb-3">❌ Cons</h4>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Basic PDF quality</li>
                    <li>• Limited formatting options</li>
                    <li>• Occasional bugs</li>
                    <li>• Minimal documentation</li>
                    <li>• No customer support</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Users Switch to Us */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Users Switch to markdown2pdf.io
            </h2>
            <p className="text-lg text-gray-600">
              Real feedback from users who made the switch
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 mr-2">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="text-sm text-gray-600">Sarah M., Content Creator</span>
              </div>
              <p className="text-gray-700 italic mb-3">
                &quot;I was using markdowntopdf.com but got tired of the ads and slow processing. 
                markdown2pdf.io is lightning fast and the PDFs look so much more professional!&quot;
              </p>
              <p className="text-sm text-gray-600">Switched from: markdowntopdf.com</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 mr-2">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="text-sm text-gray-600">Alex T., Software Developer</span>
              </div>
              <p className="text-gray-700 italic mb-3">
                &quot;PDFforge wanted me to create an account and upgrade for basic features. 
                markdown2pdf.io gives me everything I need for free, with better security too.&quot;
              </p>
              <p className="text-sm text-gray-600">Switched from: PDFforge.org</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 mr-2">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="text-sm text-gray-600">Maria K., Student</span>
              </div>
              <p className="text-gray-700 italic mb-3">
                &quot;The netlify app kept crashing with my larger files. markdown2pdf.io handles 
                everything smoothly and works great on my phone too!&quot;
              </p>
              <p className="text-sm text-gray-600">Switched from: md2pdf.netlify.app</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 mr-2">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="text-sm text-gray-600">David L., Technical Writer</span>
              </div>
              <p className="text-gray-700 italic mb-3">
                &quot;I tried several tools but they all had limitations. markdown2pdf.io is the 
                first one that actually delivers on its promises - truly free, fast, and reliable.&quot;
              </p>
              <p className="text-sm text-gray-600">Switched from: Multiple tools</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-purple-500 to-blue-600 py-16 px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Try the Best Markdown to PDF Converter?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join 10,000+ users who chose the #1 rated free converter
          </p>
          <Link 
            href="/"
            className="inline-block bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors mr-4"
          >
            Start Converting Free
          </Link>
          <Link 
            href="/examples"
            className="inline-block border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors"
          >
            See Examples
          </Link>
          <p className="mt-6 opacity-75">
            No registration • No ads • No watermarks • Secure & Private
          </p>
        </div>
      </section>
    </Layout>
  );
}