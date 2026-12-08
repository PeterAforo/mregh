'use client';
import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import SplitHeading from '@/components/motion/SplitHeading';

/* Shared light page header: breadcrumb, large split headline, intro, and a
   wide image that reveals with a clip-path and drifts with the scroll. */
type Props = {
  eyebrow: string;
  lines: string[];
  intro?: string;
  image?: string;
  imageAlt?: string;
  crumbs?: { label: string; href?: string }[];
  children?: React.ReactNode; // extra content under the intro (meta, buttons)
};

export default function PageHero({ eyebrow, lines, intro, image, imageAlt, crumbs, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const trail = crumbs ?? [{ label: 'Home', href: '/' }, { label: eyebrow }];

  return (
    <section className="relative overflow-hidden bg-[#FAF8F5] pt-40 lg:pt-48">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(17,17,17,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8 flex flex-wrap items-center gap-2 text-[14px] text-[#777]"
        >
          {trail.map((c, i) => (
            <span key={c.label} className="flex items-center gap-2">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-brand-red" />}
              {c.href ? (
                <Link href={c.href} className="transition-colors hover:text-[#111]">{c.label}</Link>
              ) : (
                <span className="text-[#111]">{c.label}</span>
              )}
            </span>
          ))}
        </motion.nav>

        <div className="grid gap-10 pb-14 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16 lg:pb-20">
          <SplitHeading
            as="h1"
            immediate
            delay={0.35}
            lines={lines}
            className="font-display text-[clamp(2.9rem,7vw,6.5rem)] font-semibold !leading-[0.98] tracking-[-0.045em] !text-[#0A0A0A]"
          />
          {(intro || children) && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}>
              {intro && <p className="max-w-lg text-lg !leading-relaxed text-[#4a4a4a] sm:text-xl">{intro}</p>}
              {children}
            </motion.div>
          )}
        </div>
      </div>

      {image && (
        <div ref={ref} className="relative mx-auto max-w-[1600px] px-3 sm:px-5">
          <motion.div
            className="relative h-[46vh] min-h-[320px] overflow-hidden rounded-2xl lg:h-[68vh]"
            initial={{ clipPath: 'inset(18% 6% 0% 6% round 24px)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
            transition={{ duration: 1.5, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.div className="absolute inset-[-10%_0]" style={{ y }}>
              <Image src={image} alt={imageAlt ?? ''} fill priority sizes="100vw" className="object-cover" />
            </motion.div>
          </motion.div>
        </div>
      )}
    </section>
  );
}

/** Small red eyebrow label used above section headings. */
export function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`mb-6 flex items-center gap-4 ${className}`}>
      <span className="h-px w-12 bg-brand-red" />
      <span className="text-[13px] font-semibold uppercase tracking-[0.3em] text-brand-red">{children}</span>
    </div>
  );
}
