import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Layout from '@/components/Layout';
import ContactForm from '@/components/ContactForm';
import { PageHero, SectionHeading, Reveal, ConsultationBand } from '@/components/shared';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { PRACTICE_AREAS, IMAGES } from '@/data/site';

export default function PracticeAreaDetail() {
  const { slug } = useParams();
  const area = PRACTICE_AREAS.find((p) => p.slug === slug);
  if (!area) return <Navigate to="/practice-areas" replace />;
  const Icon = area.icon;
  const others = PRACTICE_AREAS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <Layout title={area.title} description={area.summary}>
      <PageHero eyebrow="Practice Area" title={area.title} subtitle={area.summary} image={IMAGES.contracts} />

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Reveal>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold"><Icon className="h-7 w-7" strokeWidth={1.6} /></span>
              <h2 className="mt-6 text-2xl font-bold text-navy sm:text-3xl">Overview</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{area.description}</p>
            </Reveal>

            <Reveal className="mt-12">
              <h3 className="text-xl font-bold text-navy">Key benefits</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {area.benefits.map((b) => (
                  <div key={b} className="flex items-start gap-3 rounded-xl bg-secondary p-4"><CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold" /><span className="text-sm font-medium text-navy">{b}</span></div>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-12">
              <h3 className="text-xl font-bold text-navy">How we work</h3>
              <ol className="mt-6 space-y-5">
                {area.process.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gold font-display text-sm font-bold text-navy">{i + 1}</span>
                    <p className="pt-1 text-navy">{step}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="mt-12">
              <h3 className="text-xl font-bold text-navy">Frequently asked questions</h3>
              <Accordion type="single" collapsible className="mt-4 w-full">
                {area.faqs.map((f, i) => (
                  <AccordionItem key={i} value={`f${i}`} className="border-border">
                    <AccordionTrigger className="text-left font-semibold text-navy hover:no-underline">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-white p-6 shadow-xl shadow-navy/5 ring-1 ring-border">
              <SectionHeading title="Speak to a specialist" />
              <div className="mt-5"><ContactForm compact /></div>
            </div>
            <div className="mt-6 rounded-3xl border border-border p-6">
              <h4 className="text-sm font-semibold uppercase tracking-wide text-navy">Related areas</h4>
              <ul className="mt-3 space-y-2">
                {others.map((o) => (
                  <li key={o.slug}><Link to={`/practice-areas/${o.slug}`} className="flex items-center justify-between text-sm text-navy hover:text-gold">{o.title}<ArrowRight className="h-4 w-4" /></Link></li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <ConsultationBand />
    </Layout>
  );
}
