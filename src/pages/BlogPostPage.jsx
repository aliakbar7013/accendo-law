import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Layout from '@/components/Layout';
import { Reveal, ConsultationBand } from '@/components/shared';
import { POSTS } from '@/data/site';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return <Navigate to="/insights" replace />;
  const more = POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <Layout title={post.title} description={post.excerpt}>
      <article>
        <section className="relative flex min-h-[52vh] items-end overflow-hidden bg-navy pb-14 pt-32">
          <img src={post.img} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-navy/40" />
          <div className="relative mx-auto w-full max-w-3xl px-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{post.category}</span>
            <h1 className="mt-4 text-3xl font-bold text-white sm:text-5xl text-balance">{post.title}</h1>
            <p className="mt-5 text-white/70">{post.date} &middot; By {post.author}</p>
          </div>
        </section>

        <div className="mx-auto max-w-3xl px-6 py-16">
          <Reveal>
            <p className="text-xl font-medium leading-relaxed text-navy">{post.excerpt}</p>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-muted-foreground">
              {post.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </Reveal>
          <Link to="/insights" className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold"><ArrowLeft className="h-4 w-4" />Back to all insights</Link>
        </div>
      </article>

      <section className="border-t border-border bg-secondary py-16">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-2xl font-bold text-navy">Continue reading</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {more.map((m) => (
              <Link key={m.slug} to={`/insights/${m.slug}`} className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border transition-all hover:shadow-lg">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-gold">{m.category}</span>
                  <h3 className="mt-1 font-semibold text-navy">{m.title}</h3>
                </div>
                <ArrowRight className="h-5 w-5 flex-shrink-0 text-gold" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ConsultationBand />
    </Layout>
  );
}
