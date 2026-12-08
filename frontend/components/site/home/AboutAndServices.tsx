'use client';
import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import SplitHeading from '@/components/motion/SplitHeading';
import Reveal from '@/components/motion/Reveal';
import TiltCard from '@/components/motion/TiltCard';
import Counter from '@/components/motion/Counter';
import { useServices } from './data';

/* ---------- infinite services marquee ---------- */
export function ServicesMarquee() {
  const items = ['Architectural Design', 'Residential', 'Commercial', 'Civil Engineering', 'Interior Decoration', 'Project Management', 'Steel Structures', 'Renovation'];
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden bg-brand-red py-5">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap motion-reduce:animate-none">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-2xl text-white font-semibold tracking-[-0.035em]">
            {t}
            <span className="inline-block h-2 w-2 rotate-45 bg-white/70" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- About ---------- */
const highlights = [
  '15+ years of excellence',
  'ISO-certified processes',
  'Award-winning designs',
  'Sustainable building practices',
  'End-to-end project management',
  'Post-completion support & warranty',
];

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yBig = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);
  const ySmall = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [140, -100]);

  return (
    <section className="relative overflow-hidden bg-[#FAF8F5] py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* images with parallax + clip reveal */}
          <div ref={ref} className="relative h-[520px] sm:h-[600px]">
            <motion.div style={{ y: yBig }} className="absolute left-0 top-0 h-[78%] w-[78%] overflow-hidden rounded-2xl">
              <motion.div
                className="relative h-full w-full"
                initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.25 }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80"
                  alt="MRE Construction team at work"
                  fill
                  sizes="(max-width: 1024px) 80vw, 40vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
            <motion.div style={{ y: ySmall }} className="absolute bottom-0 right-0 h-[48%] w-[52%] overflow-hidden rounded-2xl border-[6px] border-[#FAF8F5] shadow-2xl">
              <motion.div
                className="relative h-full w-full"
                initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 1.4, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
              >
                <Image src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80" alt="Architectural drawings" fill sizes="30vw" className="object-cover" />
              </motion.div>
            </motion.div>
            {/* years badge */}
            <Reveal delay={0.6} className="absolute bottom-[12%] left-[6%] z-10">
              <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-brand-red text-center text-white shadow-2xl">
                <Counter to={15} suffix="+" className="font-display text-4xl leading-none font-semibold tracking-[-0.035em]" />
                <span className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/80">Years of<br />excellence</span>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-brand-red" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.35em] text-brand-red">Who we are</span>
            </Reveal>
            <SplitHeading
              lines={["Ghana's premier", '*construction* partner']}
              className="font-display text-[clamp(2.34rem,4.68vw,4.29rem)] font-semibold !leading-[1.02] !text-[#0A0A0A] tracking-[-0.035em]"
            />
            <Reveal delay={0.2}>
              <p className="mt-8 text-lg !leading-relaxed text-[#4a4a4a]">
                Founded in Accra, MRE Construction has been a cornerstone of Ghana&apos;s built environment for over 15 years. We combine world-class expertise with deep local knowledge to deliver exceptional results on every project.
              </p>
              <p className="mt-5 !leading-relaxed text-[#6b6b6b]">
                From luxury residential villas to landmark commercial towers, our architects, engineers and craftsmen bring unwavering dedication to quality, sustainability and innovation in every structure we build.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {highlights.map((h, i) => (
                <Reveal key={h} delay={0.1 + i * 0.06} y={20}>
                  <div className="flex items-center gap-3 border-b border-black/10 pb-4">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-red/10 text-brand-red">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span className="text-sm text-[#333]">{h}</span>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.4} className="mt-12">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 rounded-full bg-[#111111] px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-brand-red"
              >
                Discover our story <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Services ---------- */
export function ServicesGrid() {
  const services = useServices();
  return (
    <section className="relative overflow-hidden bg-[#F2EEE8] py-28 lg:py-40">
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(rgba(17,17,17,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,0.04)_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-brand-red" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.35em] text-brand-red">What we do</span>
            </Reveal>
            <SplitHeading lines={['Our *services*']} className="font-display text-[clamp(2.34rem,5.46vw,5.07rem)] font-semibold !leading-[1.02] !text-[#111111] tracking-[-0.035em]" />
          </div>
          <Reveal delay={0.2} className="max-w-md">
            <p className="text-[#555]">
              Comprehensive construction and real estate solutions, from architectural design to civil engineering, all under one roof.
            </p>
            <Link href="/services" className="group mt-6 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.2em] text-[#111111]">
              <span className="hover-underline">View all services</span>
              <ArrowUpRight size={16} className="text-brand-red transition-transform duration-300 group-hover:rotate-45" />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.1}>
              <TiltCard className="rounded-2xl">
                <Link
                  href={`/services/${s.slug}`}
                  className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border border-black/[0.06] bg-white p-8 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.3)] transition-colors duration-500 hover:border-brand-red/40"
                >
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-brand-red/[0.08] to-transparent transition-all duration-700 group-hover:h-full" />
                  <div className="relative flex items-start justify-between" style={{ transform: 'translateZ(40px)' }}>
                    <span className="font-display text-5xl leading-none text-black/10 transition-colors duration-500 group-hover:text-brand-red font-semibold tracking-[-0.035em]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 text-[#111] transition-all duration-500 group-hover:rotate-45 group-hover:border-brand-red group-hover:bg-brand-red group-hover:text-white">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                  <div className="relative" style={{ transform: 'translateZ(30px)' }}>
                    <h3 className="mb-3 font-display text-2xl !leading-none !text-[#111111] font-semibold tracking-[-0.035em]">{s.title}</h3>
                    <p className="line-clamp-3 text-sm !leading-relaxed text-[#666]">{s.description}</p>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Services image grid (bento): image, name and excerpt for each service ---------- */
const SERVICE_IMAGES: Record<string, string> = {
  'architectural-design': 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
  'interior-decoration': 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80',
  'residential-construction': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
  'commercial-construction': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
  'civil-engineering': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
  'building-renovation': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80',
  'real-estate-consultancy': 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
  'project-management': 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80',
  'bespoke-furniture-joinery': 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80',
  'steel-structures-metal-fabrication': 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&q=80',
};
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80';

// bento spans for 8 tiles on large screens (12-col grid)
const SPANS = [
  'lg:col-span-7 lg:row-span-2',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-6',
  'lg:col-span-6',
];

export function ServicesImageGrid() {
  const services = useServices().slice(0, 8);
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-brand-red" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.35em] text-brand-red">What we do</span>
            </Reveal>
            <SplitHeading lines={['Our *services*']} className="font-display text-[clamp(2.34rem,5.46vw,5.07rem)] font-semibold !leading-[1.02] !text-[#111111] tracking-[-0.035em]" />
          </div>
          <Reveal delay={0.15} className="max-w-md">
            <p className="text-[#555]">Comprehensive construction and real estate solutions, from architectural design to civil engineering, all under one roof.</p>
            <Link href="/services" className="group mt-5 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.2em] text-[#111]">
              <span className="hover-underline">View all services</span>
              <ArrowUpRight size={16} className="text-brand-red transition-transform duration-300 group-hover:rotate-45" />
            </Link>
          </Reveal>
        </div>

        <div className="grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:auto-rows-[240px] lg:grid-cols-12">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 0.08} className={`h-full ${SPANS[i] ?? 'lg:col-span-4'}`}>
              <Link href={`/services/${s.slug}`} className="group relative block h-full overflow-hidden rounded-2xl bg-[#ddd]">
                <Image
                  src={SERVICE_IMAGES[s.slug] ?? FALLBACK_IMG}
                  alt={s.title}
                  fill
                  sizes={i === 0 ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}
                  className="object-cover transition-transform [transition-duration:1400ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/0 transition-opacity duration-500 group-hover:from-black/90" />
                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold tracking-[0.15em] text-[#111] backdrop-blur">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-brand-red text-white opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100">
                  <ArrowUpRight size={18} />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
                  <h3 className={`font-display font-semibold !leading-[1.05] tracking-[-0.03em] !text-white ${i === 0 ? 'text-3xl lg:text-5xl' : 'text-2xl'}`}>{s.title}</h3>
                  <p className={`mt-2 text-sm !leading-relaxed text-white/75 ${i === 0 ? 'max-w-md lg:text-base' : 'line-clamp-2'}`}>
                    {s.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
