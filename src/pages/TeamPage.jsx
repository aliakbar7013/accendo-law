import React from 'react';
import { Linkedin } from 'lucide-react';
import Layout from '@/components/Layout';
import { PageHero, Reveal, ConsultationBand } from '@/components/shared';
import { TEAM, IMAGES } from '@/data/site';

export default function TeamPage() {
  return (
    <Layout title="Team" description="Meet the lawyers behind Accendo Law.">
      <PageHero eyebrow="Our Team" title="The people behind your case" subtitle="Experienced, approachable lawyers dedicated to your success." image={IMAGES.about} />
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={(i % 4) * 80}>
              <div className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-border">
                <div className="relative overflow-hidden">
                  <img src={m.img} alt={m.name} className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <a href={m.linkedin} aria-label={`${m.name} on LinkedIn`} className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 transition-opacity group-hover:opacity-100"><Linkedin className="h-4 w-4" /></a>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-navy">{m.name}</h3>
                  <p className="text-sm text-gold">{m.role}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{m.specialty}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <ConsultationBand />
    </Layout>
  );
}
