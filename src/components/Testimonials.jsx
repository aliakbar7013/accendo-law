import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '@/data/site';
import { SectionHeading, Reveal } from '@/components/shared';

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  const go = (d) => setI((v) => (v + d + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading center eyebrow="Client Voices" title="Trusted by ambitious businesses" />
        <Reveal className="mt-12">
          <div className="relative rounded-3xl bg-white p-8 shadow-xl shadow-navy/5 md:p-14">
            <Quote className="h-12 w-12 text-gold/30" />
            <div className="mt-1 flex gap-1">
              {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-gold text-gold" />)}
            </div>
            <p className="mt-6 text-xl font-medium leading-relaxed text-navy md:text-2xl">&ldquo;{t.quote}&rdquo;</p>
            <div className="mt-8 flex items-center justify-between">
              <div>
                <p className="font-semibold text-navy">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.title}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => go(-1)} aria-label="Previous" className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-navy transition-colors hover:bg-navy hover:text-white">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button onClick={() => go(1)} aria-label="Next" className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-navy transition-colors hover:bg-navy hover:text-white">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
