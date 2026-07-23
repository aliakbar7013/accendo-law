import React from 'react';
import { CheckCircle2, Target, HeartHandshake, ShieldCheck } from 'lucide-react';
import Layout from '@/components/Layout';
import Testimonials from '@/components/Testimonials';
import { PageHero, SectionHeading, Reveal, ConsultationBand, GoldButton } from '@/components/shared';
import { IMAGES, STATS, WHY_US } from '@/data/site';

const VALUES = [
  { icon: Target, title: 'Commercial focus', text: 'Every recommendation is grounded in your business objectives.' },
  { icon: HeartHandshake, title: 'True partnership', text: 'We invest in long-term relationships, not one-off transactions.' },
  { icon: ShieldCheck, title: 'Uncompromising integrity', text: 'Discretion, honesty and confidentiality underpin all we do.' },
];

export default function AboutPage() {
  return (
    <Layout title="About" description="Learn about Accendo Law, a boutique corporate firm with international reach.">
      <PageHero eyebrow="About Us" title="Clear counsel, commercial thinking" subtitle="A boutique corporate firm built to be the trusted legal partner behind ambitious businesses." image={IMAGES.gavel} />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <Reveal><img src={IMAGES.about} alt="Our team" className="rounded-3xl shadow-2xl shadow-navy/10" /></Reveal>
          <Reveal delay={100}>
            <SectionHeading eyebrow="Our Story" title="Founded to do law differently" subtitle="Accendo Law was established by senior lawyers who believed that world-class legal advice could also be transparent, responsive and genuinely human." />
            <p className="mt-4 text-muted-foreground">Today we advise startups raising their first round, established companies navigating complex transactions, and individuals facing high-stakes decisions. Across every matter, our promise is the same: senior expertise, clear communication and pricing you can plan around.</p>
            <ul className="mt-6 space-y-3">
              {['Over 25 years of combined partner experience', 'Trusted by 1,200+ clients across 8 sectors', 'Recognised for commercial, no-jargon advice'].map((x) => (
                <li key={x} className="flex items-center gap-3 text-navy"><CheckCircle2 className="h-5 w-5 text-gold" />{x}</li>
              ))}
            </ul>
            <div className="mt-8"><GoldButton to="/contact">Work with us</GoldButton></div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-secondary py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 text-center md:grid-cols-4">
          {/* {STATS.slice(0, 4).map((s) => (
            <Reveal key={s.label}><p className="font-display text-4xl font-bold text-navy">{s.value}</p><p className="mt-1 text-sm text-muted-foreground">{s.label}</p></Reveal>
          ))} */}
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading center eyebrow="Our Values" title="What guides our work" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <div className="h-full rounded-2xl border border-border p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-navy"><v.icon className="h-6 w-6" strokeWidth={1.6} /></span>
                  <h3 className="mt-5 text-lg font-semibold text-navy">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* <Testimonials /> */}
      <ConsultationBand />
    </Layout>
  );
}
