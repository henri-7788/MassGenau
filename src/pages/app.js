import React from 'react';
import Head from 'next/head';
import MarkdownToPdfConverter from '../components/MarkdownToPdfConverter';

export default function App() {
  return (
    <>
      <Head>
        <title>App - markdown2pdf.io</title>
        <meta name="description" content="Der vollständige markdown2pdf.io Converter als App-Ansicht." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github.min.css" />
      </Head>

      {/* Pure Converter App ohne Navigation */}
      <div className="min-h-screen">
        <MarkdownToPdfConverter />
      </div>
    </>
  );
}