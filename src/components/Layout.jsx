import React from 'react';
import { Helmet } from 'react-helmet';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Conversion from '@/components/Conversion';
import { FIRM } from '@/data/site';

export default function Layout({ children, title, description }) {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{title ? `${title} | ${FIRM.name}` : `${FIRM.name} — ${FIRM.tagline}`}</title>
        <meta name="description" content={description || FIRM.tagline} />
      </Helmet>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <Conversion />
    </div>
  );
}
