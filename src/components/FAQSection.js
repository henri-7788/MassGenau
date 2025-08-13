import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQItem = ({ question, answer, isOpen, onToggle }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
    <button
      onClick={onToggle}
      className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset"
    >
      <span className="font-medium text-gray-900 dark:text-white pr-4">
        {question}
      </span>
      {isOpen ? (
        <ChevronUp className="w-5 h-5 text-primary-500 flex-shrink-0" />
      ) : (
        <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
      )}
    </button>
    
    {isOpen && (
      <div className="px-6 pb-5">
        <div className="text-gray-600 dark:text-gray-400 leading-relaxed">
          {answer}
        </div>
      </div>
    )}
  </div>
);

const FAQSection = () => {
  const [openItems, setOpenItems] = useState(new Set([0])); // Erstes Item ist standardmäßig offen

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  const faqs = [
    {
      question: 'Is markdown2pdf.io really completely free?',
      answer: 'Yes! markdown2pdf.io is 100% free to use forever. No hidden costs, no conversion limits, no registration required. We believe everyone should have access to professional PDF conversion tools.'
    },
    {
      question: 'How secure is my data and files?',
      answer: 'Your privacy is our top priority. All conversions happen locally in your browser - your files never leave your device or get uploaded to our servers. What stays with you, stays with you.'
    },
    {
      question: 'Do I need to create an account or register?',
      answer: 'No account needed! Simply visit our website and start converting immediately. No email verification, no personal information required, no passwords to remember. Just upload and convert.'
    },
    {
      question: 'What markdown features are supported?',
      answer: 'We support full GitHub Flavored Markdown including tables, checklists, code blocks with syntax highlighting, blockquotes, lists, links, images, and much more. Perfect for any markdown content.'
    },
    {
      question: 'Does it work on mobile devices?',
      answer: 'Absolutely! Our converter works perfectly on smartphones and tablets. The interface automatically adapts to your screen size for easy use on any device.'
    },
    {
      question: 'Are there any file size limits?',
      answer: 'No strict limits! Unlike other tools that restrict file sizes, we handle most markdown files without issues. Very large documents may take a bit longer to process, but there are no artificial restrictions.'
    },
    {
      question: 'How fast is the conversion?',
      answer: 'Lightning fast! Most conversions complete in under a second. Since everything happens in your browser, there\'s no waiting for server processing or upload times.'
    },
    {
      question: 'Will my images be included in the PDF?',
      answer: 'Yes! Images in your markdown will be included in the PDF output. Both linked images and embedded images work perfectly with proper formatting.'
    },
    {
      question: 'Can I use this for professional documents?',
      answer: 'Definitely! Our PDF output is professional-quality with proper typography, spacing, and formatting. Perfect for reports, documentation, articles, and business documents.'
    },
    {
      question: 'What browsers are supported?',
      answer: 'Works in all modern browsers including Chrome, Firefox, Safari, and Edge. No plugins or extensions required - just visit the website and start converting.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6">
            <HelpCircle className="w-4 h-4 mr-2" />
Frequently Asked Questions
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Everything You Need to Know
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Answers to the most common questions about our free markdown to PDF converter. 
            Still have questions? We&apos;re here to help!
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 mb-16">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openItems.has(index)}
              onToggle={() => toggleItem(index)}
            />
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center bg-gradient-to-r from-primary-50 to-gold-50 dark:from-primary-900/20 dark:to-primary-900/10 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Still Have Questions?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Can&apos;t find what you&apos;re looking for? Contact us via email and we&apos;ll help you get the most out of our converter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:info@markdown2pdf.io"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors duration-200"
            >
Email Support
            </a>
            <a
              href="#faq"
              className="inline-flex items-center justify-center px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
            >
View All FAQs
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;