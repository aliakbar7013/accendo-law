import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Scale, MapPin, Phone, Mail, Linkedin, Twitter, Facebook, ArrowRight } from 'lucide-react';
import { FIRM, NAV, PRACTICE_AREAS } from '@/data/site';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white/70">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
                <Scale className="h-5 w-5 text-gold" />
              </span>
              <span className="text-xl font-bold text-white">{FIRM.name}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed">{FIRM.tagline}</p>
            <div className="mt-5 flex gap-3">
              {[Linkedin, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-gold hover:text-navy">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV.map((n) => (
                <li key={n.to}><Link to={n.to} className="transition-colors hover:text-gold">{n.label}</Link></li>
              ))}
              <li><Link to="/privacy-policy" className="transition-colors hover:text-gold">Privacy Policy</Link></li>
              <li><Link to="/terms" className="transition-colors hover:text-gold">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Practice Areas</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRACTICE_AREAS.slice(0, 7).map((p) => (
                <li key={p.slug}><Link to={`/practice-areas/${p.slug}`} className="transition-colors hover:text-gold">{p.title}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Get in Touch</h4>
            <ul className="mt-4 space-y-3 text-sm">
              {/* <li className="flex gap-3"><MapPin className="h-4 w-4 flex-shrink-0 text-gold" />{FIRM.address}</li> */}
              <li className="flex gap-3"><Phone className="h-4 w-4 flex-shrink-0 text-gold" /><a href={FIRM.phoneHref} className="hover:text-gold">{FIRM.phone}</a></li>
              <li className="flex gap-3"><Mail className="h-4 w-4 flex-shrink-0 text-gold" /><a href={`mailto:${FIRM.email}`} className="hover:text-gold">{FIRM.email}</a></li>
            </ul>
            {/* <form
              onSubmit={(e) => { e.preventDefault(); if (email) setDone(true); }}
              className="mt-5"
            >
              <p className="text-xs uppercase tracking-wider text-white">Newsletter</p>
              {done ? (
                <p className="mt-2 text-sm text-gold">Thank you — you are subscribed.</p>
              ) : (
                <div className="mt-2 flex overflow-hidden rounded-full bg-white/10 ring-1 ring-white/15">
                  <input
                    type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="w-full bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none"
                  />
                  <button type="submit" aria-label="Subscribe" className="flex items-center bg-gold px-3 text-navy">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </form> */}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs sm:flex-row">
          <p>&copy; {year} {FIRM.name}. All rights reserved.</p>
          <p>Accendo Law is a trading name. Regulated for legal services.</p>
        </div>
      </div>
    </footer>
  );
}
