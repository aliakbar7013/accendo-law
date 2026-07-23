import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, CalendarCheck, ArrowUpRight, CheckCircle2, Linkedin } from 'lucide-react';
import Layout from '@/components/Layout';
import Testimonials from '@/components/Testimonials';
import ContactForm from '@/components/ContactForm';
import { Reveal, SectionHeading, Eyebrow, GoldButton, OutlineButton, ConsultationBand } from '@/components/shared';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import {
  FIRM, IMAGES, STATS, PRACTICE_AREAS, INDUSTRIES, WHY_US, TEAM, FAQS, POSTS,
} from '@/data/site';

export default function HomePage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative flex min-h-[100dvh] items-center overflow-hidden bg-navy">
        <img src={IMAGES.hero} alt="Accendo Law offices" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pt-24">
          <Reveal className="max-w-3xl">
            <Eyebrow>{FIRM.name}</Eyebrow>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl text-balance">
              Strategic legal solutions for <span className="text-gold">modern business.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              Commercial, decisive counsel for businesses, startups and individuals — combining big-firm expertise with transparent pricing and genuine partnership.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <GoldButton to="/contact"><CalendarCheck className="h-4 w-4" />Book Consultation</GoldButton>
              <OutlineButton href={FIRM.phoneHref} light><Phone className="h-4 w-4" />Call Now</OutlineButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trust */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-border md:grid-cols-5 md:divide-y-0">
          {/* {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="flex flex-col items-center px-4 py-8 text-center">
              <span className="font-display text-3xl font-bold text-navy md:text-4xl">{s.value}</span>
              <span className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{s.label}</span>
            </Reveal>
          ))} */}
        </div>
      </section>

      {/* About */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <Reveal className="relative">
            <img src={IMAGES.about} alt="Accendo Law team" className="rounded-3xl object-cover shadow-2xl shadow-navy/10" />
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-navy p-6 text-white shadow-xl sm:block">
              <p className="font-display text-3xl font-bold text-gold">25+</p>
              <p className="text-sm text-white/70">years of trusted counsel</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading eyebrow="About the Firm" title="A boutique firm with international reach" subtitle="Accendo Law was founded on a simple belief: legal advice should be clear, commercial and genuinely partnered with your goals. We combine the depth of a large practice with the responsiveness and warmth of a boutique." />
            <ul className="mt-6 space-y-3">
              {['Senior lawyers on every matter', 'Transparent, fixed-fee pricing', 'Response guaranteed within 24 hours'].map((x) => (
                <li key={x} className="flex items-center gap-3 text-navy"><CheckCircle2 className="h-5 w-5 text-gold" />{x}</li>
              ))}
            </ul>
            <div className="mt-8"><GoldButton to="/about">Learn more about us</GoldButton></div>
          </Reveal>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading center eyebrow="Practice Areas" title="Full-service legal expertise" subtitle="Comprehensive support across every discipline your business needs — click any area to explore." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_AREAS.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.slug} delay={(i % 3) * 80}>
                  <Link to={`/practice-areas/${p.slug}`} className="group flex h-full flex-col rounded-2xl bg-white p-7 shadow-sm ring-1 ring-border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-navy transition-colors group-hover:bg-gold group-hover:text-navy">
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-5 flex items-center gap-1.5 text-lg font-semibold text-navy">{p.title}<ArrowUpRight className="h-4 w-4 text-gold opacity-0 transition-opacity group-hover:opacity-100" /></h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <ConsultationBand />

      {/* Industries */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading center eyebrow="Industries We Serve" title="Sector expertise that matters" subtitle="We understand the commercial context of your industry, not just the law." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind, i) => {
              const Icon = ind.icon;
              return (
                <Reveal key={ind.title} delay={(i % 4) * 70}>
                  <div className="group h-full rounded-2xl border border-border p-7 transition-colors hover:border-gold hover:bg-navy">
                    <Icon className="h-8 w-8 text-gold" strokeWidth={1.5} />
                    <h3 className="mt-4 text-lg font-semibold text-navy group-hover:text-white">{ind.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground group-hover:text-white/70">{ind.blurb}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="relative overflow-hidden bg-navy py-20 md:py-28">
        <img src={IMAGES.skyline} alt="" className="absolute inset-0 h-full w-full object-cover opacity-10" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading center light eyebrow="Why Choose Us" title="The Accendo difference" subtitle="Six reasons ambitious clients choose to build a long-term relationship with us." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map((w, i) => {
              const Icon = w.icon;
              return (
                <Reveal key={w.title} delay={(i % 3) * 80}>
                  <div className="h-full rounded-2xl border border-white/10 glass-navy p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-gold"><Icon className="h-6 w-6" strokeWidth={1.6} /></span>
                    <h3 className="mt-5 text-lg font-semibold text-white">{w.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{w.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      {/* <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Our Team" title="Meet the people behind your case" />
            <OutlineButton to="/team">View full team</OutlineButton>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={(i % 4) * 80}>
                <div className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-border">
                  <div className="relative overflow-hidden">
                    <img src={m.img} alt={m.name} className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <a href={m.linkedin} aria-label="LinkedIn" className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 transition-opacity group-hover:opacity-100"><Linkedin className="h-4 w-4" /></a>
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
        </div>
      </section> */}

      {/* <Testimonials /> */}

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading eyebrow="FAQs" title="Answers to common questions" subtitle="Cannot find what you need? Reach out and we will help directly." />
          <Reveal>
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem key={i} value={`i${i}`} className="border-border">
                  <AccordionTrigger className="text-left text-base font-semibold text-navy hover:no-underline">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* Insights */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Insights" title="Latest legal thinking" />
            <OutlineButton to="/insights">All articles</OutlineButton>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post, i) => (
              <Reveal key={post.slug} delay={i * 90}>
                <Link to={`/insights/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-xl">
                  <div className="overflow-hidden">
                    <img src={post.img} alt={post.title} className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-xs font-semibold uppercase tracking-wide text-gold">{post.category}</span>
                    <h3 className="mt-2 text-lg font-semibold leading-snug text-navy">{post.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground">{post.excerpt}</p>
                    <span className="mt-4 text-xs text-muted-foreground">{post.date}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Contact" title="Start a confidential conversation" subtitle="Tell us about your matter and we will respond within 24 hours." />
            <div className="mt-6 space-y-3 text-navy">
              <p className="font-medium">{FIRM.address}</p>
              <p><a href={FIRM.phoneHref} className="hover:text-gold">{FIRM.phone}</a></p>
              <p><a href={`mailto:${FIRM.email}`} className="hover:text-gold">{FIRM.email}</a></p>
            </div>
          </Reveal>
          {/* <Reveal delay={100}>
            <div className="rounded-3xl bg-white p-6 shadow-xl shadow-navy/5 ring-1 ring-border sm:p-8">
              <ContactForm />
            </div>
          </Reveal> */}
        </div>
      </section>
    </Layout>
  );
}
