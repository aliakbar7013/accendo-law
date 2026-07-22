import React from 'react';
import Layout from '@/components/Layout';
import { PageHero } from '@/components/shared';
import { FIRM } from '@/data/site';

const CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'This Privacy Policy explains how Accendo Law collects, uses and protects the personal information you share with us.',
    sections: [
      { h: 'Information we collect', p: 'We collect information you provide directly, such as your name, contact details and details of your legal matter, as well as limited technical data when you use our website.' },
      { h: 'How we use your information', p: 'We use your information to provide legal services, respond to enquiries, manage our relationship with you and comply with our legal and regulatory obligations.' },
      { h: 'Confidentiality', p: 'All information you share with us is treated as strictly confidential and, where applicable, protected by legal professional privilege.' },
      { h: 'Data sharing', p: 'We do not sell your data. We may share information with trusted service providers or where required by law, always under appropriate safeguards.' },
      { h: 'Your rights', p: 'You have the right to access, correct or request deletion of your personal data. To exercise these rights, contact us using the details below.' },
      { h: 'Contact', p: `For any privacy queries, email ${FIRM.email} or write to us at ${FIRM.address}.` },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    intro: 'These Terms & Conditions govern your use of the Accendo Law website and the basis on which we may provide services.',
    sections: [
      { h: 'Use of this website', p: 'The content on this website is provided for general information only and does not constitute legal advice. You should not act on it without seeking professional guidance.' },
      { h: 'No solicitor-client relationship', p: 'Contacting us through this website does not create a solicitor-client relationship. Such a relationship arises only when we formally agree to act for you in writing.' },
      { h: 'Intellectual property', p: 'All content, branding and materials on this website are owned by Accendo Law and may not be reproduced without our written permission.' },
      { h: 'Limitation of liability', p: 'We accept no liability for any loss arising from reliance on the general information contained on this website.' },
      { h: 'Governing law', p: 'These terms are governed by the laws of England and Wales, and any disputes are subject to the exclusive jurisdiction of its courts.' },
      { h: 'Contact', p: `For questions about these terms, email ${FIRM.email}.` },
    ],
  },
};

export default function LegalPage({ kind }) {
  const c = CONTENT[kind];
  return (
    <Layout title={c.title} description={c.intro}>
      <PageHero eyebrow="Legal" title={c.title} />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-lg text-muted-foreground">{c.intro}</p>
          <p className="mt-2 text-sm text-muted-foreground">Last updated {new Date().getFullYear()}</p>
          <div className="mt-10 space-y-8">
            {c.sections.map((s) => (
              <div key={s.h}>
                <h2 className="text-xl font-bold text-navy">{s.h}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
