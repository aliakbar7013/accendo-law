import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, CalendarCheck, Phone } from 'lucide-react';
import { FIRM } from '@/data/site';

export default function Conversion() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a
        href={FIRM.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110"
      >
        <MessageCircle className="h-7 w-7" />
      </a>

      <div className={`fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 transition-all duration-300 ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}>
        <a href={FIRM.phoneHref} aria-label="Call now" className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy shadow-lg ring-1 ring-border transition-transform hover:scale-110">
          <Phone className="h-5 w-5" />
        </a>
        <Link
          to="/contact"
          className="flex items-center gap-2 rounded-full bg-gold px-5 py-3.5 text-sm font-semibold text-navy shadow-xl shadow-gold/25 transition-transform hover:scale-105"
        >
          <CalendarCheck className="h-4 w-4" />Book Consultation
        </Link>
      </div>
    </>
  );
}
