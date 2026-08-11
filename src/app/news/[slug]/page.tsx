import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { BackToTop } from '@/components/BackToTop';
import { getPostBySlug, getRelatedPosts, getAllPosts } from '@/lib/queries';
import { formatDate } from '@/lib/utils';
import { Calendar, User, Clock, ArrowLeft, ArrowRight } from 'lucide-react';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Post not found' };
  return {
    title: `${post.title} | Oxford Constructions`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      images: post.cover_image ? [post.cover_image] : undefined,
    },
  };
}

const categoryLabels: Record<string, string> = {
  news: 'News',
  awards: 'Awards',
  insights: 'Insights',
  projects: 'Projects',
  careers: 'Careers',
};

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return notFound();

  const related = getRelatedPosts(slug, post.category, 3);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Header */}
        <section className="bg-gradient-to-b from-brand-50 to-white py-12">
          <div className="container-custom max-w-3xl">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-sm text-brand-500 hover:text-brand-900 mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              All Posts
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded bg-accent-500 text-white">
                {categoryLabels[post.category] || post.category}
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-brand-900 leading-tight mb-5">
              {post.title}
            </h1>
            <p className="text-lg text-brand-600 mb-6">{post.excerpt}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-brand-500 pb-8 border-b border-brand-200">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-accent-500 text-white flex items-center justify-center font-semibold text-xs">
                  {post.author
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <span className="font-semibold text-brand-700">{post.author}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {formatDate(post.published_at)}
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {post.read_minutes} min read
              </div>
            </div>
          </div>
        </section>

        {/* Cover image */}
        {post.cover_image && (
          <section className="container-custom max-w-4xl mb-12">
            <div className="relative aspect-[16/9] rounded-lg overflow-hidden bg-brand-100 shadow-xl">
              <Image src={post.cover_image} alt={post.title} fill className="object-cover" priority />
            </div>
          </section>
        )}

        {/* Body */}
        <section className="container-custom max-w-3xl pb-12">
          <article className="prose prose-lg max-w-none">
            {post.body.split('\n\n').map((para, i) => {
              if (para.startsWith('**') && para.endsWith('**')) {
                return (
                  <p key={i} className="font-bold text-brand-900">
                    {para.replace(/\*\*/g, '')}
                  </p>
                );
              }
              return (
                <p key={i} className="text-brand-700 leading-relaxed mb-4">
                  {para}
                </p>
              );
            })}
          </article>

          {/* Tags */}
          <div className="mt-10 pt-8 border-t border-brand-200">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-brand-700">Category:</span>
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-accent-50 text-accent-700 border border-accent-100">
                {categoryLabels[post.category] || post.category}
              </span>
            </div>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="bg-brand-50 py-16">
            <div className="container-custom max-w-5xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-900 mb-8">
                More from {categoryLabels[post.category]}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    href={`/news/${r.slug}`}
                    className="group bg-white rounded-lg overflow-hidden border border-brand-100 hover:shadow-lg transition"
                  >
                    <div className="relative aspect-[4/3] bg-brand-100">
                      {r.cover_image && (
                        <Image
                          src={r.cover_image}
                          alt={r.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-base font-bold text-brand-900 group-hover:text-accent-600 transition-colors line-clamp-2 mb-2">
                        {r.title}
                      </h3>
                      <p className="text-xs text-brand-500">{formatDate(r.published_at)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <CookieConsent />
      <BackToTop />
    </>
  );
}
