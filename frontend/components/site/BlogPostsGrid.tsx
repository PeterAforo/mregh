'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface Post {
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  category: string;
  slug: string;
  readTime: string;
}

/* Featured latest article + filterable grid. Categories come from the posts themselves. */
export default function BlogPostsGrid({ posts }: { posts: Post[] }) {
  const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category)))];
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? posts : posts.filter((p) => p.category === active);
  const [featured, ...rest] = filtered;

  return (
    <>
      <LayoutGroup>
        <div className="mb-14 flex flex-wrap gap-2" role="tablist" aria-label="Filter articles">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={`relative rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors ${active === c ? 'text-white' : 'text-[#333] hover:text-[#111]'}`}
            >
              {active === c ? (
                <motion.span layoutId="blog-pill" className="absolute inset-0 rounded-full bg-[#111]" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
              ) : (
                <span className="absolute inset-0 rounded-full border border-black/15" />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>

      <AnimatePresence mode="wait">
        <motion.div key={active} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
          {featured && (
            <Link href={`/blog/${featured.slug}`} className="group grid items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EFEAE2]">
                <Image src={featured.image} alt={featured.title} fill priority sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover transition-transform [transition-duration:1200ms] group-hover:scale-105" />
                <span className="absolute left-5 top-5 rounded-full bg-brand-red px-4 py-1.5 text-[13px] font-semibold text-white">Latest</span>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3 text-[14px] text-[#777]">
                  <span className="font-semibold text-brand-red">{featured.category}</span>
                  <span className="h-1 w-1 rounded-full bg-[#bbb]" />
                  <span>{featured.date}</span>
                  <span className="h-1 w-1 rounded-full bg-[#bbb]" />
                  <span>{featured.readTime}</span>
                </div>
                <h2 className="mt-4 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold !leading-[1.06] tracking-[-0.035em] !text-[#111] transition-colors group-hover:!text-brand-red">{featured.title}</h2>
                <p className="mt-5 text-[17px] !leading-relaxed text-[#555]">{featured.excerpt}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-[#111]">
                  Read article <ArrowUpRight size={17} className="text-brand-red transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </div>
            </Link>
          )}

          {rest.length > 0 && (
            <div className="mt-20 grid gap-x-6 gap-y-14 border-t border-black/10 pt-16 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post, i) => (
                <motion.div key={post.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}>
                  <Link href={`/blog/${post.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EFEAE2]">
                      <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[13px] font-semibold text-[#111] backdrop-blur">{post.category}</span>
                    </div>
                    <div className="mt-5 text-[14px] text-[#777]">{post.date} · {post.readTime}</div>
                    <h3 className="mt-2 font-display text-[1.5rem] font-semibold !leading-[1.15] tracking-[-0.025em] !text-[#111] transition-colors group-hover:!text-brand-red">{post.title}</h3>
                    <p className="mt-3 line-clamp-3 text-[16px] !leading-relaxed text-[#5a5a5a]">{post.excerpt}</p>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {filtered.length === 0 && <p className="py-16 text-center text-[#666]">No articles in this category yet.</p>}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
