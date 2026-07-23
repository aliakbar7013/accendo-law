import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Layout from '@/components/Layout';
// import ContactForm from '@/components/ContactForm';
import { PageHero, SectionHeading, Reveal } from '@/components/shared';
import { FIRM, IMAGES } from '@/data/site';

export default function ContactPage() {
  return (
    <Layout title="Contact" description="Book a confidential consultation with Accendo Law.">
      <PageHero eyebrow="Contact" title="Let's talk about your matter" subtitle="Book a confidential consultation — we respond within 24 hours." image={IMAGES.handshake} />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Get in Touch" title="Book a consultation" subtitle="Complete the form and a member of our team will be in touch shortly." />
            <div className="mt-8 space-y-5">
              {[
                // { icon: MapPin, label: 'Office', value: FIRM.address },
                { icon: Phone, label: 'Phone', value: FIRM.phone, href: FIRM.phoneHref },
                { icon: Mail, label: 'Email', value: FIRM.email, href: `mailto:${FIRM.email}` },
              ].map((c) => (
                <div key={c.label} className="flex gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy"><c.icon className="h-5 w-5" /></span>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{c.label}</p>
                    {c.href ? <a href={c.href} className="text-navy hover:text-gold">{c.value}</a> : <p className="text-navy">{c.value}</p>}
                  </div>
                </div>
              ))}
              <div className="flex gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy"><Clock className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Business hours</p>
                  {FIRM.hours.map((h) => <p key={h.day} className="text-sm text-navy">{h.day}: <span className="text-muted-foreground">{h.time}</span></p>)}
                </div>
              </div>
            </div>
          </Reveal>

          {/* <Reveal delay={100}>
            <div className="rounded-3xl bg-white p-6 shadow-xl shadow-navy/5 ring-1 ring-border sm:p-8">
              <ContactForm />
            </div>
          </Reveal> */}
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="overflow-hidden rounded-3xl border border-border">
            {/* <iframe
              title="Accendo Law location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-0.092%2C51.516%2C-0.082%2C51.521&layer=mapnik&marker=51.5185%2C-0.087"
              className="h-[400px] w-full border-0" loading="lazy"
            /> */}
          </div>
        </div>
      </section>
    </Layout>
  );
}
