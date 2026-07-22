import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Scale, CalendarCheck } from 'lucide-react';
import { NAV, FIRM } from '@/data/site';
import { GoldButton } from '@/components/shared';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const solid = scrolled || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? 'bg-white/90 shadow-sm backdrop-blur-lg' : 'bg-transparent'}`}>
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${solid ? 'bg-navy' : 'bg-white/10 ring-1 ring-white/30'}`}>
            <Scale className="h-5 w-5 text-gold" />
          </span>
          <span className={`text-xl font-bold tracking-tight ${solid ? 'text-navy' : 'text-white'}`}>{FIRM.name}</span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-gold ${
                    isActive ? 'text-gold' : solid ? 'text-navy/80' : 'text-white/90'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={FIRM.phoneHref} className={`flex items-center gap-2 text-sm font-medium ${solid ? 'text-navy' : 'text-white'}`}>
            <Phone className="h-4 w-4 text-gold" />Call
          </a>
          <GoldButton to="/contact" className="!px-5 !py-2.5"><CalendarCheck className="h-4 w-4" />Book</GoldButton>
        </div>

        <button onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" className={`lg:hidden ${solid ? 'text-navy' : 'text-white'}`}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-white lg:hidden">
          <ul className="flex flex-col px-6 py-4">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={({ isActive }) => `block py-3 text-base font-medium ${isActive ? 'text-gold' : 'text-navy'}`}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="mt-3 flex gap-3">
              <GoldButton to="/contact" className="flex-1 justify-center">Book Consultation</GoldButton>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
