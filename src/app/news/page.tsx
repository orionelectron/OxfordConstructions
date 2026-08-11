import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { BackToTop } from '@/components/BackToTop';
import { getAllPosts } from '@/lib/queries';
import { formatDate } from '@/lib/utils';
import { Calendar, User, Clock, ArrowRight, Tag } from 'lucide-react';

export const metadata = {
  title: 'News & Insights | Oxford Constructions',
  description:
    'Project updates, industry insights, and news from Oxford Constructions — Nepal\'s trusted construction partner.',
};

const categoryLabels: Record<string, string> = {
  news: 'News',
  awards: 'Awards',
  insights: 'Insights',
  projects: 'Projects',
  careers: 'Careers',
};

export const dynamic = 'force-dynamic';

export default function NewsPage() {
  const posts = getAllPosts();
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-12 bg-gradient-to-b from-brand-900 to-brand-950 text-white">
          <div className="container-custom">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/20 text-accent-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-accent-500/30">
                News & Insights
              </div>
              <h1 className="font-display text-5xl md:text-6xl font-bold mb-4">
                From the field
              </h1>
              <p className="text-brand-300 text-lg">
                Project updates, awards, industry insights, and career opportunities from the
                Oxford Constructions team.
              </p>
            </div>
          </div>
        </section>

        {/* Featured + grid */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            {posts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-brand-500">No posts yet. Check back soon.</p>
              </div>
            ) : (
              <>
                {/* Featured */}
                {featured && (
                  <Link
                    href={`/news/${featured.slug}`}
                    className="group block mb-12 grid grid-cols-1 lg:grid-cols-2 gap-8 bg-brand-50 rounded-lg overflow-hidden hover:shadow-xl transition"
                  >
                    <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden bg-brand-100">
                      {featured.cover_image && (
                        <Image
                          src={featured.cover_image}
                          alt={featured.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      )}
                    </div>
                    <div className="p-8 lg:p-10 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded bg-accent-500 text-white">
                          Featured
                        </span>
                        <span className="text-xs uppercase tracking-wider text-accent-600 font-semibold">
                          {categoryLabels[featured.category] || featured.category}
                        </span>
                      </div>
                      <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-900 mb-4 group-hover:text-accent-600 transition-colors leading-tight">
                        {featured.title}
                      </h2>
                      <p className="text-brand-600 leading-relaxed mb-5">{featured.excerpt}</p>
                      <div className="flex items-center gap-4 text-xs text-brand-500">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(featured.published_at)}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5" />
                          {featured.author}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {featured.read_minutes} min read
                        </div>
                      </div>
                    </div>
                  </Link>
                )}

                {/* Grid */}
                {rest.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {rest.map((post) => (
                      <Link
                        key={post.id}
                        href={`/news/${post.slug}`}
                        className="group block card overflow-hidden"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-brand-100">
                          {post.cover_image && (
                            <Image
                              src={post.cover_image}
                              alt={post.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                          )}
                          <div className="absolute top-3 left-3">
                            <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded bg-white/95 text-brand-900">
                              {categoryLabels[post.category] || post.category}
                            </span>
                          </div>
                        </div>
                        <div className="p-5">
                          <h3 className="font-display text-lg font-bold text-brand-900 group-hover:text-accent-600 transition-colors line-clamp-2 mb-2">
                            {post.title}
                          </h3>
                          <p className="text-sm text-brand-600 line-clamp-2 mb-3">
                            {post.excerpt}
                          </p>
                          <div className="flex items-center gap-3 text-xs text-brand-500">
                            <span>{formatDate(post.published_at)}</span>
                            <span>·</span>
                            <span>{post.read_minutes} min read</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <CookieConsent />
      <BackToTop />
    </>
  );
}
