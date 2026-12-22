import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';
import SeoHead from '@/components/seo/SeoHead';
import { SITE } from '@/content/seo/site';
import RichText, { FaqList } from '@/components/seo/RichText';
import { RelatedLinks, CtaBox } from '@/pages/LandingPage';
import NotFoundPage from '@/pages/NotFoundPage';
import VideoFeature, { GODADDY_VIDEO } from '@/components/VideoFeature';
import NewsletterSignup from '@/components/NewsletterSignup';
import {
  findPost, articleSchema, faqSchema, breadcrumbSchema, formatDate, readMinutes,
} from '@/content/seo';

const BlogPostPage = () => {
  const { slug } = useParams();
  const post = findPost(slug);
  if (!post) return <NotFoundPage />;

  return (
    <>
      <SeoHead
        title={post.metaTitle}
        description={post.metaDescription}
        path={post.path}
        type="article"
        image={post.image || SITE.blogImage}
        schemas={[
          articleSchema(post),
          faqSchema(post.faqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: post.path },
          ]),
        ]}
      />
      <div className="pt-20">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-6">
            <Link to="/" className="hover:text-[#FFD700]">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/blog" className="hover:text-[#FFD700]">Blog</Link>
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#06B6D4]">{post.category}</span>
            {post.series && <span className="rounded-full border border-[#FFD700]/40 bg-[#FFD700]/10 px-3 py-0.5 text-xs font-semibold text-[#B45309] dark:text-[#FFD700]">{post.series}</span>}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground font-heading mt-3 mb-5">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground mb-10">
            <span>By the Unified Hive team</span>
            <span className="inline-flex items-center gap-1"><Calendar size={14} aria-hidden="true" /><time dateTime={post.date}>{formatDate(post.date)}</time></span>
            <span className="inline-flex items-center gap-1"><Clock size={14} aria-hidden="true" />{readMinutes(post.body)} min read</span>
          </div>
          {post.series && (
            <div className="mb-10 flex items-center gap-4 rounded-2xl border border-border bg-muted/40 p-4">
              <img src="/characters/hex-sm.webp" alt="Hex, the Unified Hive guardian bee" width="56" height="56" className="h-14 w-14 rounded-full bg-[#0C0E11] object-cover" loading="lazy" />
              <img src="/characters/buzz-sm.webp" alt="Buzz, the Unified Hive robot bee" width="56" height="56" className="-ml-6 h-14 w-14 rounded-full bg-[#0C0E11] object-cover ring-2 ring-background" loading="lazy" />
              <p className="text-sm text-muted-foreground">A {post.series === 'Hex Guides' ? 'short guide' : 'full setup walkthrough'} with Hex and Buzz{post.length ? `, from the ${post.length} video in the All in One Hive series` : ''}.</p>
            </div>
          )}
          {post.slug.includes('godaddy') && <VideoFeature video={GODADDY_VIDEO} />}
          <RichText blocks={post.body} />
          <FaqList faqs={post.faqs} />
          <div className="my-12"><NewsletterSignup source={post.path} /></div>
          <RelatedLinks paths={post.related} />
          <CtaBox />
        </article>
      </div>
    </>
  );
};

export default BlogPostPage;
