import React from 'react';
import Layout from '@/components/Layout';
import { PageHero, Reveal, ConsultationBand } from '@/components/shared';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { FAQS, PRACTICE_AREAS, IMAGES } from '@/data/site';

export default function FaqsPage() {
  const areaFaqs = PRACTICE_AREAS.slice(0, 6).flatMap((a) => a.faqs.slice(0, 1).map((f) => ({ ...f, tag: a.title })));
  return (
    <Layout title="FAQs" description="Frequently asked questions about working with Accendo Law.">
      <PageHero eyebrow="FAQs" title="Frequently asked questions" subtitle="Everything you need to know about working with us." image={IMAGES.contracts} />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <h2 className="text-xl font-bold text-navy">General</h2>
            <Accordion type="single" collapsible className="mt-4 w-full">
              {FAQS.map((f, i) => (
                <AccordionItem key={i} value={`g${i}`} className="border-border">
                  <AccordionTrigger className="text-left font-semibold text-navy hover:no-underline">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
          <Reveal className="mt-12">
            <h2 className="text-xl font-bold text-navy">By practice area</h2>
            <Accordion type="single" collapsible className="mt-4 w-full">
              {areaFaqs.map((f, i) => (
                <AccordionItem key={i} value={`a${i}`} className="border-border">
                  <AccordionTrigger className="text-left font-semibold text-navy hover:no-underline"><span><span className="text-xs uppercase tracking-wide text-gold">{f.tag}</span><br />{f.q}</span></AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>
      <ConsultationBand />
    </Layout>
  );
}
