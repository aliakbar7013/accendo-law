import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Layout from '@/components/Layout';
import { PageHero, Reveal, ConsultationBand } from '@/components/shared';
import { PRACTICE_AREAS, IMAGES } from '@/data/site';

export default function PracticeAreasPage() {
  return (
    <Layout title="Practice Areas" description="Explore Accendo Law's full-service legal practice areas.">
      <PageHero eyebrow="Practice Areas" title="Full-service legal expertise" subtitle="Comprehensive counsel across every discipline your business or personal matter requires." image={IMAGES.contracts} />
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRACTICE_AREAS.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.slug} delay={(i % 3) * 70}>
                <Link to={`/practice-areas/${p.slug}`} className="group flex h-full flex-col rounded-2xl bg-white p-7 shadow-sm ring-1 ring-border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-navy transition-colors group-hover:bg-gold"><Icon className="h-6 w-6" strokeWidth={1.6} /></span>
                  <h3 className="mt-5 flex items-center gap-1.5 text-lg font-semibold text-navy">{p.title}<ArrowUpRight className="h-4 w-4 text-gold opacity-0 transition-opacity group-hover:opacity-100" /></h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
      <ConsultationBand />
    </Layout>
  );
}
