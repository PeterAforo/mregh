'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import SplitHeading from '@/components/motion/SplitHeading';
import Reveal from '@/components/motion/Reveal';
import Magnetic from '@/components/motion/Magnetic';
import { usePosts, useTestimonials } from './data';
import { useContent } from '@/lib/siteContent';

/* ---------- Process: a line draws down the page as you scroll ---------- */
const DEFAULT_STEPS = [
  { title: 'Consultation', text: 'We listen to your goals, assess the site and agree on scope, budget and timeline.' },
  { title: 'Design & Planning', text: 'Architects and engineers turn the brief into drawings, 3D visuals and approved permits.' },
  { title: 'Construction', text: 'Our site teams build to spec with strict quality, safety and progress reporting.' },
  { title: 'Handover & Support', text: 'We hand over a finished, inspected building, backed by post-completion support and warranty.' },
];

export function ProcessSection() {
  const c = useContent();
  const steps = c.pairs('process_steps');
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="bg-white py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-brand-red" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.35em] text-brand-red">How we work</span>
            </Reveal>
            <SplitHeading lines={['From idea', 'to *keys*']} className="font-display text-[clamp(2.34rem,4.68vw,4.29rem)] font-semibold !leading-[1.02] !text-[#0A0A0A] tracking-[-0.035em]" />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-sm text-[#5a5a5a]">{c.text('process_intro')}</p>
            </Reveal>
          </div>

          <div ref={ref} className="relative pl-12 sm:pl-16">
            <div className="absolute bottom-2 left-[15px] top-2 w-px bg-black/10 sm:left-[19px]" />
            <motion.div style={{ scaleY: lineScale }} className="absolute bottom-2 left-[15px] top-2 w-px origin-top bg-brand-red sm:left-[19px]" />
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={0.05} className="relative pb-16 last:pb-0">
                <span className="absolute -left-12 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-brand-red bg-white text-[12px] font-semibold text-brand-red sm:-left-16 sm:h-10 sm:w-10">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-3xl !leading-none !text-[#0A0A0A] sm:text-4xl font-semibold tracking-[-0.035em]">{s.title}</h3>
                <p className="mt-4 max-w-md text-[#5a5a5a]">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
export function TestimonialsSection() {
  const items = useTestimonials();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const t = items[i % items.length];

  const go = (d: number) => {
    setDir(d);
    setI((v) => (v + d + items.length) % items.length);
  };

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => go(1), 7000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length, reduce, i]);

  return (
    <section className="relative overflow-hidden bg-[#FAF8F5] py-28 lg:py-40">
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red/[0.05] blur-[160px]" />
      <div className="relative mx-auto max-w-5xl px-6 text-center sm:px-8">
        <Reveal className="mb-6 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-brand-red" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.35em] text-brand-red">What our clients say</span>
          <span className="h-px w-12 bg-brand-red" />
        </Reveal>

        <div className="relative min-h-[340px] sm:min-h-[300px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={i}
              custom={dir}
              initial={{ opacity: 0, x: 60 * dir, filter: 'blur(8px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: -60 * dir, filter: 'blur(8px)' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span aria-hidden className="block font-serif text-8xl leading-none text-brand-red">&ldquo;</span>
              <blockquote className="mx-auto max-w-3xl font-serif text-2xl !leading-snug text-[#111] sm:text-3xl lg:text-4xl">{t.content}</blockquote>
              <figcaption className="mt-10 flex items-center justify-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-brand-red/40">
                  <Image src={t.image} alt={t.name} fill sizes="56px" className="object-cover" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold text-[#111]">{t.name}</div>
                  <div className="text-xs text-brand-red">{t.position}</div>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-center gap-6">
          <button onClick={() => go(-1)} aria-label="Previous testimonial" className="flex h-12 w-12 items-center justify-center rounded-full border border-black/15 text-[#111] transition-colors hover:border-brand-red hover:bg-brand-red hover:text-white">
            <ArrowLeft size={18} />
          </button>
          <div className="flex gap-2">
            {items.map((_, k) => (
              <button
                key={k}
                onClick={() => { setDir(k > i ? 1 : -1); setI(k); }}
                aria-label={`Show testimonial ${k + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? 'w-10 bg-brand-red' : 'w-4 bg-black/15 hover:bg-black/30'}`}
              />
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="Next testimonial" className="flex h-12 w-12 items-center justify-center rounded-full border border-black/15 text-[#111] transition-colors hover:border-brand-red hover:bg-brand-red hover:text-white">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Blog ---------- */
export function BlogSection() {
  const posts = usePosts();
  return (
    <section className="bg-white py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-brand-red" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.35em] text-brand-red">Insights & articles</span>
            </Reveal>
            <SplitHeading lines={['From the *site*']} className="font-display text-[clamp(2.34rem,5.46vw,5.07rem)] font-semibold !leading-[1.02] !text-[#0A0A0A] tracking-[-0.035em]" />
          </div>
          <Link href="/blog" className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0A0A0A]">
            <span className="hover-underline">View all posts</span>
            <ArrowUpRight size={16} className="text-brand-red transition-transform duration-300 group-hover:rotate-45" />
          </Link>
        </div>
        <div className="grid gap-10 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.12}>
              <Link href={`/blog/${p.slug}`} className="group block">
                <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image src={p.image} alt={p.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform [transition-duration:1200ms] group-hover:scale-110" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0A0A0A] backdrop-blur">{p.category}</span>
                </div>
                <div className="mb-3 text-[12px] uppercase tracking-[0.2em] text-[#999]">{p.date}</div>
                <h3 className="font-display text-2xl !leading-[1] !text-[#0A0A0A] transition-colors group-hover:!text-brand-red font-semibold tracking-[-0.035em]">{p.title}</h3>
                <p className="mt-3 line-clamp-2 text-sm text-[#6b6b6b]">{p.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Closing CTA ---------- */
export function CtaSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 0.5], reduce ? [1, 1] : [1.25, 1]);
  const x1 = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['10%', '-25%']);

  return (
    <section ref={ref} className="relative overflow-hidden py-32 lg:py-44">
      <motion.div style={{ scale }} className="absolute inset-0">
        <Image src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=75" alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-[#0A0A0A]/80" />
      <motion.div aria-hidden style={{ x: x1 }} className="pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[18vw] uppercase leading-none text-white/[0.05]">
        Let&apos;s build something extraordinary
      </motion.div>
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <SplitHeading lines={['Ready to start', 'your *project?*']} className="font-display text-[clamp(2.34rem,6.24vw,5.46rem)] font-semibold !leading-[1.02] !text-white tracking-[-0.035em]" />
        <Reveal delay={0.3}>
          <p className="mx-auto mt-6 max-w-md text-white/65">Let&apos;s build something extraordinary together. Talk to our team for a free consultation.</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <Link href="/contact" className="group inline-flex items-center gap-3 rounded-full bg-brand-red px-9 py-4 text-[13px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-[#0A0A0A]">
                Get free consultation <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
              </Link>
            </Magnetic>
            <a href="tel:+233502210601" className="text-[13px] font-semibold uppercase tracking-[0.2em] text-white/80 hover:text-white">
              or call +233 502 210 601
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
