import React from 'react';
import Layout from '@/components/Layout';
import { PageHero, Reveal, ConsultationBand } from '@/components/shared';
import { INDUSTRIES, IMAGES } from '@/data/site';

export default function IndustriesPage() {
  return (
    <Layout title="Industries" description="Sector expertise across technology, healthcare, finance and more.">
      <PageHero eyebrow="Industries" title="Sector expertise that matters" subtitle="We understand the commercial context of your industry — not just the law that governs it." image={IMAGES.skyline} />
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <Reveal key={ind.title} delay={(i % 4) * 70}>
                <div className="group h-full rounded-2xl border border-border p-8 transition-colors hover:border-gold hover:bg-navy">
                  <Icon className="h-9 w-9 text-gold" strokeWidth={1.5} />
                  <h3 className="mt-5 text-xl font-semibold text-navy group-hover:text-white">{ind.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground group-hover:text-white/70">{ind.blurb}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      <ConsultationBand />
    </Layout>
  );
}
