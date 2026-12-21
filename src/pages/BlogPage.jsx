import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, ArrowRight, Tag } from 'lucide-react';
import SeoHead from '@/components/seo/SeoHead';
import AnimatedContent from '@/components/AnimatedContent';
import NewsletterSignup from '@/components/NewsletterSignup';
import { blogPosts, landingPages, blogSchema, breadcrumbSchema, formatDate } from '@/content/seo';

export const BLOG_META = {
  title: 'Microsoft 365, Intune & IT Guides for Small Business | Unified Hive Blog',
  description: 'Practical guides on leaving GoDaddy\'s Microsoft 365, Intune and Autopilot, Microsoft 365 security, Power Automate and IT support for small and growing businesses.',
};

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [cat, setCat] = useState('All');
  const [shown, setShown] = useState(12);
  const cats = ['All', ...Array.from(new Set(blogPosts.map((p) => p.category)))];
  const q = searchTerm.trim().toLowerCase();
  const filteredPosts = blogPosts.filter((post) =>
    (cat === 'All' || post.category === cat) &&
    (!q || post.title.toLowerCase().includes(q) || post.category.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q)));

  return (
    <>
      <SeoHead
        title={BLOG_META.title}
        description={BLOG_META.description}
        path="/blog"
        image="https://www.unifiedhive.com/og/blog.jpg"
        schemas={[
          blogSchema(blogPosts),
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }]),
        ]}
      />

      <div className="pt-20" id="main-content">
        <section className="bg-gradient-to-br from-[#001F3F] via-[#003366] to-[#001F3F] text-white py-16" aria-label="Blog header">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedContent type="text" className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 font-heading">Microsoft 365 and IT guides</h1>
              <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-8">
                Plain-English advice on Microsoft 365, Intune, security and automation for small and growing businesses, including step-by-step guides with Hex and Buzz.
              </p>
              <div className="max-w-xl mx-auto relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={20} className="text-gray-400" aria-hidden="true" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-3 rounded-lg border-none text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FFC107]"
                  placeholder="Search guides, for example GoDaddy or Intune"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  aria-label="Search blog posts"
                />
              </div>
            </AnimatedContent>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-[#001F3F] dark:text-white font-heading mb-4">Latest articles</h2>
              <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
                {cats.map((c) => (
                  <button key={c} type="button" onClick={() => { setCat(c); setShown(12); }} aria-pressed={cat === c}
                    className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${cat === c ? 'border-[#FFD700] bg-[#FFD700] text-[#0C0E11]' : 'border-border text-muted-foreground hover:border-[#FFD700]/60 hover:text-foreground'}`}>
                    {c}
                  </button>
                ))}
              </div>
              <div className="space-y-6">
                {filteredPosts.length > 0 ? filteredPosts.slice(0, shown).map((post) => (
                  <article key={post.slug} className="bg-white dark:bg-[#121519] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 dark:border-white/[0.06]">
                    <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-[#B8860B] dark:text-[#FFC107] uppercase tracking-wider">
                      <Tag size={14} aria-hidden="true" />{post.category}
                    </div>
                    <h3 className="text-xl font-bold text-[#001F3F] dark:text-white mb-3 font-heading">
                      <Link to={post.path} className="hover:text-[#B8860B] dark:hover:text-[#FFC107] transition-colors">{post.title}</Link>
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center text-xs text-muted-foreground">
                        <Calendar size={14} className="mr-1" aria-hidden="true" />
                        <time dateTime={post.date}>{formatDate(post.date)}</time>
                      </span>
                      <Link to={post.path} className="inline-flex items-center text-sm font-semibold text-[#001F3F] dark:text-white hover:text-[#B8860B] dark:hover:text-[#FFC107]" aria-label={`Read ${post.title}`}>
                        Read more <ArrowRight size={16} className="ml-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                )) : (
                  <div className="text-center py-12 bg-white/[0.03] rounded-lg">
                    <p className="text-muted-foreground">No articles match your search.</p>
                  </div>
                )}
              </div>
              {filteredPosts.length > shown && (
                <div className="mt-8 text-center">
                  <button type="button" onClick={() => setShown((n) => n + 12)} className="rounded-full border border-[#FFD700]/60 px-6 py-2.5 text-sm font-semibold text-foreground hover:bg-[#FFD700]/10">
                    Show more ({filteredPosts.length - shown} left)
                  </button>
                </div>
              )}
            </div>

            <aside className="lg:col-span-1 space-y-8">
              <NewsletterSignup source="/blog" />
              <div className="glass-card p-6">
                <h2 className="text-xl font-bold text-foreground font-heading mb-4">Our services</h2>
                <ul className="space-y-3">
                  {landingPages.map((p) => (
                    <li key={p.path}>
                      <Link to={p.path} className="text-sm text-foreground/80 hover:text-[#B8860B] dark:hover:text-[#FFD700]">{p.navTitle}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#001F3F] dark:bg-white/[0.06] text-white rounded-xl p-6">
                <h2 className="text-xl font-bold mb-2 font-heading">Still on GoDaddy's Microsoft 365?</h2>
                <p className="text-sm text-gray-300 mb-4">We move you to a tenant you own, and we don't charge for the migration work.</p>
                <Link to="/services/godaddy-microsoft-365-migration" className="inline-flex items-center text-sm font-bold text-[#FFC107]">
                  See the free migration <ArrowRight size={16} className="ml-1" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogPage;
