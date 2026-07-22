import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { PageHero, Reveal, ConsultationBand } from '@/components/shared';
import { POSTS, IMAGES } from '@/data/site';

export default function InsightsPage() {
  return (
    <Layout title="Insights" description="Legal insights and articles from Accendo Law.">
      <PageHero eyebrow="Insights" title="Legal thinking & analysis" subtitle="Practical perspectives on the legal issues shaping business today." image={IMAGES.gavel} />
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 80}>
              <Link to={`/insights/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="overflow-hidden"><img src={post.img} alt={post.title} className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gold">{post.category}</span>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-navy">{post.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{post.excerpt}</p>
                  <span className="mt-4 text-xs text-muted-foreground">{post.date} &middot; {post.author}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <ConsultationBand />
    </Layout>
  );
}
