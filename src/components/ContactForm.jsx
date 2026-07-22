import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { GoldButton } from '@/components/shared';
import { PRACTICE_AREAS } from '@/data/site';

export default function ContactForm({ compact = false }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', area: '', message: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-2xl bg-secondary p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-gold" />
        <h3 className="mt-4 text-xl font-bold text-navy">Message received</h3>
        <p className="mt-2 text-muted-foreground">Thank you, {form.name || 'there'}. A member of our team will respond within 24 hours.</p>
      </div>
    );
  }

  const input = 'w-full rounded-xl border border-input bg-white px-4 py-3 text-sm text-navy placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30';

  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
      <div className={`grid gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-navy">Full name</label>
          <input required value={form.name} onChange={set('name')} className={input} placeholder="Jane Smith" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-navy">Email</label>
          <input required type="email" value={form.email} onChange={set('email')} className={input} placeholder="jane@company.com" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-navy">Phone</label>
          <input value={form.phone} onChange={set('phone')} className={input} placeholder="+44 ..." />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-navy">Practice area</label>
          <select value={form.area} onChange={set('area')} className={input}>
            <option value="">Select an area</option>
            {PRACTICE_AREAS.map((p) => <option key={p.slug} value={p.title}>{p.title}</option>)}
            <option value="Other">Other / not sure</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-navy">How can we help?</label>
        <textarea required rows={compact ? 3 : 5} value={form.message} onChange={set('message')} className={input} placeholder="Tell us briefly about your matter..." />
      </div>
      <GoldButton type="submit" className="w-full justify-center sm:w-auto">Request Consultation</GoldButton>
      <p className="text-xs text-muted-foreground">Your enquiry is 100% confidential and protected by legal privilege.</p>
    </form>
  );
}
