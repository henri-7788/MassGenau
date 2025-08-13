import React from 'react';

const StructuredData = ({ type = 'website', data = {} }) => {
  const getStructuredData = () => {
    const baseData = {
      '@context': 'https://schema.org',
      '@type': type,
      name: 'markdown2pdf.io - Free Markdown to PDF Converter',
      url: 'https://markdown2pdf.io',
      description: 'Convert your markdown files to PDF instantly. Free online tool, no registration required, secure conversion in your browser.',
      image: 'https://markdown2pdf.io/og-image.png',
      ...data
    };

    switch (type) {
      case 'SoftwareApplication':
        return {
          ...baseData,
          '@type': 'SoftwareApplication',
          applicationCategory: 'Utility',
          operatingSystem: 'Web Browser',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            description: 'Free markdown to PDF conversion tool'
          },
          featureList: [
            'No Registration Required',
            'Completely Free Forever', 
            'Secure - Files Never Leave Your Browser',
            'Instant Conversion',
            'Professional PDF Output',
            'Works on All Devices'
          ],
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            ratingCount: '2847',
            bestRating: '5',
            worstRating: '1'
          },
          creator: {
            '@type': 'Organization',
            name: 'markdown2pdf.io',
            url: 'https://markdown2pdf.io'
          }
        };

      case 'FAQPage':
        return {
          ...baseData,
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Is markdown2pdf.io really completely free?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes! markdown2pdf.io is 100% free to use forever. No hidden costs, no conversion limits, no registration required. We believe everyone should have access to professional PDF conversion tools.'
              }
            },
            {
              '@type': 'Question',
              name: 'How secure is my data and files?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Your privacy is our top priority. All conversions happen locally in your browser - your files never leave your device or get uploaded to our servers. What stays with you, stays with you.'
              }
            },
            {
              '@type': 'Question',
              name: 'Do I need to create an account or register?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No account needed! Simply visit our website and start converting immediately. No email verification, no personal information required, no passwords to remember. Just upload and convert.'
              }
            },
            {
              '@type': 'Question',
              name: 'What markdown features are supported?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We support full GitHub Flavored Markdown including tables, checklists, code blocks with syntax highlighting, blockquotes, lists, links, images, and much more. Perfect for any markdown content.'
              }
            },
            {
              '@type': 'Question',
              name: 'Does it work on mobile devices?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely! Our converter works perfectly on smartphones and tablets. The interface automatically adapts to your screen size for easy use on any device.'
              }
            }
          ]
        };

      case 'HowTo':
        return {
          ...baseData,
          '@type': 'HowTo',
          name: 'How to Convert Markdown to PDF in 3 Simple Steps',
          description: 'Learn how to convert markdown to PDF in just 3 easy steps. No registration required, completely free, and works in your browser.',
          image: 'https://markdown2pdf.io/how-to-convert-markdown-to-pdf.png',
          totalTime: 'PT1M',
          estimatedCost: {
            '@type': 'MonetaryAmount',
            currency: 'USD',
            value: '0'
          },
          tool: [
            {
              '@type': 'HowToTool',
              name: 'markdown2pdf.io converter'
            },
            {
              '@type': 'HowToTool',
              name: 'Web browser'
            }
          ],
          supply: [
            {
              '@type': 'HowToSupply',
              name: 'Markdown file or text'
            }
          ],
          step: [
            {
              '@type': 'HowToStep',
              name: 'Upload or paste your markdown',
              text: 'Upload your .md file or simply paste your markdown text into our editor. Supports GitHub Flavored Markdown, tables, code blocks, and more.',
              image: 'https://markdown2pdf.io/step1-upload.png'
            },
            {
              '@type': 'HowToStep',
              name: 'Instant conversion',
              text: 'Our tool automatically converts your markdown to a beautiful PDF. No waiting, no processing time - see your PDF preview instantly!',
              image: 'https://markdown2pdf.io/step2-convert.png'
            },
            {
              '@type': 'HowToStep',
              name: 'Download your PDF',
              text: 'Click the download button to get your professionally formatted PDF. Perfect formatting, clean layout, ready to share or print.',
              image: 'https://markdown2pdf.io/step3-download.png'
            }
          ]
        };

      case 'Article':
        return {
          ...baseData,
          '@type': 'Article',
          headline: data.headline || 'Free Markdown to PDF Converter Examples',
          author: {
            '@type': 'Organization',
            name: 'markdown2pdf.io'
          },
          publisher: {
            '@type': 'Organization',
            name: 'markdown2pdf.io',
            logo: {
              '@type': 'ImageObject',
              url: 'https://markdown2pdf.io/logo.png'
            }
          },
          datePublished: '2024-01-01',
          dateModified: new Date().toISOString(),
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': data.url || 'https://markdown2pdf.io'
          }
        };

      case 'WebApplication':
        return {
          ...baseData,
          '@type': 'WebApplication',
          applicationCategory: 'UtilityApplication',
          browserRequirements: 'Requires modern web browser',
          operatingSystem: 'Cross-platform',
          permissions: 'No permissions required',
          storageRequirements: 'No storage required',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD'
          }
        };

      default:
        return baseData;
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(getStructuredData())
      }}
    />
  );
};

export default StructuredData;