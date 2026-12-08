'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Award, ClipboardCheck, PenTool, ShieldCheck } from 'lucide-react';
import SplitHeading from '@/components/motion/SplitHeading';
import Reveal from '@/components/motion/Reveal';
import { useContent } from '@/lib/siteContent';

/* ---------- Full-bleed image that grows from a framed card to edge-to-edge as you scroll ---------- */
export function ScrollExpandImage() {
  const c = useContent();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const inset = useTransform(scrollYProgress, [0, 1], ['12%', '0%']);
  const radius = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const clipPath = useMotionTemplate`inset(0% ${inset} round ${radius}px)`;
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const textY = useTransform(scrollYProgress, [0, 1], [80, 0]);

  return (
    <section ref={ref} className="relative bg-[#FAF8F5] pb-4">
      <motion.div style={{ clipPath }} className="relative h-[70vh] min-h-[460px] overflow-hidden lg:h-[88vh]">
        <motion.div style={{ scale }} className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=2000&q=80"
            alt="Modern building facade"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/10" />
        <motion.div style={{ y: textY }} className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-12 sm:px-8 lg:px-12 lg:pb-16">
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.35em] text-white/80">{c.text('hero_tagline')}</p>
          <h2 className="max-w-4xl font-display text-[clamp(2.15rem,5.46vw,5.07rem)] !leading-[1.02] !text-white font-semibold tracking-[-0.035em]">
            {c.text('banner_title')}
          </h2>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------- Sectors: big hover list with an image that follows the cursor (pattern used by top AEC firms) ---------- */
const SECTORS = [
  { title: 'Residential', tag: 'Villas · Estates · Apartments', href: '/services/residential-construction', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80' },
  { title: 'Commercial', tag: 'Offices · Hotels · Retail', href: '/services/commercial-construction', image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80' },
  { title: 'Infrastructure', tag: 'Roads · Bridges · Drainage', href: '/services/civil-engineering', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80' },
  { title: 'Interiors', tag: 'Interior design · Joinery · Furniture', href: '/services/interior-decoration', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80' },
  { title: 'Steel & Fabrication', tag: 'Structures · Canopies · Gates', href: '/services/steel-structures-metal-fabrication', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=900&q=80' },
];

export function SectorsShowcase() {
  const c = useContent();
  const sectors = c.pairs('sectors').slice(0, SECTORS.length).map((x, i) => ({ ...SECTORS[i], title: x.title, tag: x.text }));
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 180, damping: 22, mass: 0.6 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !listRef.current) return;
    const r = listRef.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <section className="bg-[#FAF8F5] py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-14 grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-brand-red" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.35em] text-brand-red">Markets we serve</span>
            </Reveal>
            <SplitHeading lines={['What we *build*']} className="font-display text-[clamp(2.34rem,5.46vw,5.07rem)] font-semibold !leading-[1.02] !text-[#111111] tracking-[-0.035em]" />
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-md text-[#555] lg:ml-auto">
              From family homes to national infrastructure, one experienced team delivers every type of project, start to finish.
            </p>
          </Reveal>
        </div>

        <div ref={listRef} className="relative" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
          {sectors.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05} y={30}>
              <Link
                href={s.href}
                onPointerEnter={() => setActive(i)}
                className="group relative flex items-center justify-between gap-6 border-t border-black/10 py-7 last:border-b lg:py-9"
              >
                <div className="flex items-center gap-5 lg:gap-10">
                  <span className="w-8 text-xs font-semibold text-black/30">{String(i + 1).padStart(2, '0')}</span>
                  {/* thumbnail on touch screens */}
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg lg:hidden">
                    <Image src={s.image} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                  <span className="font-display text-2xl leading-none text-[#111] transition-all duration-500 group-hover:translate-x-3 group-hover:text-brand-red sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em]">
                    {s.title}
                  </span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="hidden text-sm text-[#777] md:block">{s.tag}</span>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-black/10 text-[#111] transition-all duration-500 group-hover:rotate-45 group-hover:border-brand-red group-hover:bg-brand-red group-hover:text-white">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}

          {/* floating preview (desktop mouse only) */}
          <motion.div
            aria-hidden
            style={{ x: sx, y: sy }}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block"
          >
            <AnimatePresence>
              {active !== null && (
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative -ml-40 -mt-28 h-56 w-80 overflow-hidden rounded-2xl shadow-2xl"
                >
                  <Image src={sectors[active].image} alt="" fill sizes="320px" className="object-cover" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Why MRE: trust pillars (taken from the live site's promises) ---------- */
const PILLARS = [
  { Icon: Award, title: 'ISO-certified processes', text: 'Documented quality control on every stage of every build.' },
  { Icon: PenTool, title: 'Award-winning designs', text: 'Architecture and interiors that are as functional as they are beautiful.' },
  { Icon: ClipboardCheck, title: 'End-to-end management', text: 'One team from first sketch to handover, delivered on time and on budget.' },
  { Icon: ShieldCheck, title: 'Warranty-backed', text: 'Post-completion support and warranty on the work we deliver.' },
];

export function WhyMre() {
  const c = useContent();
  const pillars = c.pairs('why_items').slice(0, 4).map((x, i) => ({ Icon: PILLARS[i % PILLARS.length].Icon, title: x.title, text: x.text }));
  return (
    <section className="bg-[#F2EEE8] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-brand-red" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.35em] text-brand-red">Why MRE</span>
            </Reveal>
            <SplitHeading lines={['Built on *trust*']} className="font-display text-[clamp(2.34rem,4.68vw,4.29rem)] font-semibold !leading-[1.02] !text-[#111111] tracking-[-0.035em]" />
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-md text-[#555]">{c.text('why_intro')}</p>
          </Reveal>
        </div>
        <div className="grid gap-px overflow-hidden rounded-3xl border border-black/[0.06] bg-black/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08} className="h-full">
              <div className="group h-full bg-white p-8 transition-colors duration-500 hover:bg-[#FAF8F5] lg:p-10">
                <span className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-red/[0.08] text-brand-red transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-brand-red group-hover:text-white">
                  <Icon size={24} strokeWidth={1.6} />
                </span>
                <h3 className="font-display text-2xl !leading-none !text-[#111] font-semibold tracking-[-0.035em]">{title}</h3>
                <p className="mt-3 text-sm !leading-relaxed text-[#666]">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
