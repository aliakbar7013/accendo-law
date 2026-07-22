import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, CalendarCheck } from 'lucide-react';
import { FIRM } from '@/data/site';

export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in-view' : ''} ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
      <span className="h-px w-8 bg-gold" />
      {children}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, light = false, center = false }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className={`mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-[1.1] text-balance ${light ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-white/70' : 'text-muted-foreground'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

const btnBase = 'inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2';

export function GoldButton({ to, href, children, className = '', onClick, type }) {
  const cls = `${btnBase} bg-gold px-7 py-3.5 text-navy shadow-lg shadow-gold/20 hover:brightness-105 hover:-translate-y-0.5 ${className}`;
  if (to) return <Link to={to} className={cls}>{children}<ArrowRight className="h-4 w-4" /></Link>;
  if (href) return <a href={href} className={cls}>{children}</a>;
  return <button type={type} onClick={onClick} className={cls}>{children}</button>;
}

export function OutlineButton({ to, href, children, className = '', light = false }) {
  const cls = `${btnBase} border px-7 py-3.5 ${light ? 'border-white/40 text-white hover:bg-white/10' : 'border-navy/20 text-navy hover:bg-navy hover:text-white'} ${className}`;
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  if (href) return <a href={href} className={cls}>{children}</a>;
  return <span className={cls}>{children}</span>;
}

export function ConsultationBand() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 md:py-20">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <h3 className="text-2xl font-bold text-white sm:text-3xl">Ready to discuss your matter?</h3>
          <p className="mt-2 max-w-xl text-white/70">Book a confidential consultation and get a clear, commercial view of your options within 24 hours.</p>
        </div>
        <div className="flex flex-shrink-0 flex-col gap-3 sm:flex-row">
          <GoldButton to="/contact"><CalendarCheck className="h-4 w-4" />Book Consultation</GoldButton>
          <OutlineButton href={FIRM.phoneHref} light><Phone className="h-4 w-4" />Call Now</OutlineButton>
        </div>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, subtitle, image }) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden bg-navy pb-14 pt-32">
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-navy/40" />
        </>
      )}
      <div className="relative mx-auto w-full max-w-6xl px-6">
        <Reveal>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl text-balance">{title}</h1>
          {subtitle && <p className="mt-5 max-w-2xl text-lg text-white/70">{subtitle}</p>}
        </Reveal>
      </div>
    </section>
  );
}
