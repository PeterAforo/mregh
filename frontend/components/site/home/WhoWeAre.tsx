'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Compass, HardHat, Sofa, ClipboardList, Linkedin } from 'lucide-react';
import SplitHeading from '@/components/motion/SplitHeading';
import Reveal from '@/components/motion/Reveal';
import Counter from '@/components/motion/Counter';
import { useTeam } from './data';
import { useContent } from '@/lib/siteContent';

/* ------------------------------------------------------------------
   "Who we are": a fuller company introduction.
   1. statement + photo collage with parallax and a since-2009 badge
   2. scroll-lit manifesto
   3. our story / mission / vision / values tabs
   4. the four disciplines under one roof
   5. leadership & team (from the CMS; hidden until members are added)
   NOTE: mission, vision and values copy are drafts for MRE to confirm.
   ------------------------------------------------------------------ */

const TABS = [
  {
    key: 'story',
    label: 'Our story',
    title: 'Founded in Accra in 2009',
    body: 'MRE Construction began in 2009 with a simple idea: bring architects, engineers, interior designers and project managers together under one roof, so clients get one partner from first sketch to final handover. More than 150 projects later, that idea still shapes everything we do.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1400&q=80',
  },
  {
    key: 'mission',
    label: 'Mission',
    title: 'Build with integrity, deliver with pride',
    body: 'To design and build spaces of lasting quality for Ghanaian families, businesses and communities, delivered safely, on time and on budget, with complete transparency at every stage.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1400&q=80',
  },
  {
    key: 'vision',
    label: 'Vision',
    title: 'Building creative communities',
    body: "To be West Africa's most trusted design-and-build partner, known for architecture that is beautiful, sustainable and made to serve the people who use it.",
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=80',
  },
  {
    key: 'values',
    label: 'Values',
    title: 'What we stand for',
    body: 'Quality without shortcuts. Honest pricing and clear communication. Safety on every site. Respect for our clients, our people and the environment we build in.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=80',
  },
];

const DISCIPLINES = [
  { icon: Compass, title: 'Architects', text: 'Concept, planning approvals and detailed design that balance beauty with buildability.' },
  { icon: HardHat, title: 'Engineers', text: 'Structural and civil engineering for safe, durable buildings and infrastructure.' },
  { icon: Sofa, title: 'Interior designers', text: 'Interiors, bespoke furniture and joinery that complete the space.' },
  { icon: ClipboardList, title: 'Project managers', text: 'One point of contact keeping cost, quality and programme on track.' },
];

function ManifestoWord({ word, i, total, progress }: { word: string; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total;
  const opacity = useTransform(progress, [start, start + 1 / total], [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block pr-[0.28em]">
      {word}
    </motion.span>
  );
}

function Manifesto({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <p ref={ref} className="font-display text-[clamp(1.75rem,3.6vw,3.25rem)] font-medium !leading-[1.18] tracking-[-0.03em] text-[#111]">
      {words.map((w, i) => (
        <ManifestoWord key={i} word={w} i={i} total={words.length} progress={scrollYProgress} />
      ))}
    </p>
  );
}

export default function WhoWeAre({ showTeam = true }: { showTeam?: boolean }) {
  const collage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: collage, offset: ['start end', 'end start'] });
  const yBig = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const ySmall = useTransform(scrollYProgress, [0, 1], [140, -100]);
  const [tab, setTab] = useState(0);
  const team = useTeam();
  const c = useContent();
  // tab text comes from the CMS; photos stay in a fixed order
  const tabs = TABS.map((t) => ({ ...t, title: c.text(`${t.key}_title`) || t.title, body: c.text(`${t.key}_text`) || t.body }));
  const disciplines = c.pairs('disciplines').slice(0, 4).map((d, i) => ({ icon: DISCIPLINES[i % DISCIPLINES.length].icon, title: d.title, text: d.text }));

  return (
    <section id="who-we-are" className="relative overflow-hidden bg-[#FAF8F5] py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* 1. statement + collage */}
        <div className="grid gap-16 lg:grid-cols-[1.05fr_1fr] lg:items-stretch lg:gap-20">
          <div>
            <Reveal className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-brand-red" />
              <span className="text-[13px] font-semibold uppercase tracking-[0.3em] text-brand-red">Who we are</span>
            </Reveal>
            <SplitHeading
              lines={['One team,', 'from first *sketch*', 'to final key']}
              className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold !leading-[1.02] tracking-[-0.035em] !text-[#0A0A0A]"
            />
            <Reveal delay={0.2}>
              <p className="mt-8 text-lg !leading-relaxed text-[#3d3d3d] sm:text-xl">
                {c.text('about_intro')}
              </p>
              <p className="mt-5 text-[17px] !leading-relaxed text-[#5a5a5a]">
                {c.text('about_more')}
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-10 grid grid-cols-3 gap-6 border-t border-black/10 pt-8">
              {[
                { to: c.num('stat_years'), suffix: '+', label: 'Years of experience' },
                { to: c.num('stat_projects'), suffix: '+', label: 'Projects delivered' },
                { to: c.num('stat_team'), suffix: '+', label: 'Professionals' },
              ].map((s) => (
                <div key={s.label}>
                  <Counter to={s.to} suffix={s.suffix} className="block font-display text-3xl font-semibold leading-none tracking-[-0.03em] text-[#111] lg:text-4xl" />
                  <span className="mt-2 block text-[14px] text-[#666]">{s.label}</span>
                </div>
              ))}
            </Reveal>
          </div>

          {/* collage: large photo, overlapping detail photo, badge pinned to the photo corner.
              The reveal is triggered by the (unclipped) wrapper so it always fires. */}
          <motion.div
            ref={collage}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="relative h-[540px] sm:h-[680px] lg:h-full lg:min-h-[680px]"
          >
            <motion.div style={{ y: yBig }} className="absolute right-0 top-0 h-[80%] w-[84%] overflow-hidden rounded-2xl bg-[#EFEAE2]">
              <motion.div
                className="relative h-full w-full"
                variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.2 }, show: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 } }}
                transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
              >
                <Image src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1400&q=80" alt="MRE Construction team on site" fill sizes="(max-width: 1024px) 90vw, 45vw" className="object-cover" />
              </motion.div>
            </motion.div>
            <motion.div style={{ y: ySmall }} className="absolute bottom-0 left-0 h-[42%] w-[52%] overflow-hidden rounded-2xl border-[6px] border-[#FAF8F5] bg-[#EFEAE2] shadow-2xl">
              <motion.div
                className="relative h-full w-full"
                variants={{ hidden: { clipPath: 'inset(0% 100% 0% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)' } }}
                transition={{ duration: 1.4, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
              >
                <Image src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80" alt="Architectural drawings" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
              </motion.div>
            </motion.div>
            <motion.div
              variants={{ hidden: { opacity: 0, scale: 0.6, rotate: -20 }, show: { opacity: 1, scale: 1, rotate: 0 } }}
              transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-[16%] top-[7%] z-10 sm:-ml-[72px]"
            >
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full border-[6px] border-[#FAF8F5] bg-brand-red text-center text-white shadow-2xl sm:h-36 sm:w-36">
                <span className="text-[12px] uppercase tracking-[0.2em] text-white/80">Since</span>
                <span className="font-display text-4xl font-semibold leading-none tracking-[-0.035em]">{c.text('founded_year')}</span>
                <span className="mt-1 text-[12px] uppercase tracking-[0.2em] text-white/80">Accra</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* 2. manifesto */}
        <div className="mx-auto mt-32 max-w-5xl lg:mt-44">
          <Manifesto text={c.text('manifesto')} />
        </div>

        {/* 3. story / mission / vision / values */}
        <div className="mt-32 grid gap-10 lg:mt-44 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="flex flex-col">
            <div role="tablist" aria-label="About MRE" className="flex flex-wrap gap-2">
              {tabs.map((t, i) => (
                <button
                  key={t.key}
                  role="tab"
                  type="button"
                  aria-selected={tab === i}
                  onClick={() => setTab(i)}
                  className={`relative rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors ${tab === i ? 'text-white' : 'text-[#333] hover:text-[#111]'}`}
                >
                  {tab === i && <motion.span layoutId="wwa-tab" className="absolute inset-0 rounded-full bg-[#111]" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  {tab !== i && <span className="absolute inset-0 rounded-full border border-black/15" />}
                  <span className="relative">{t.label}</span>
                </button>
              ))}
            </div>
            <div className="relative mt-10 min-h-[260px]" role="tabpanel">
              <AnimatePresence mode="wait">
                <motion.div key={tab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
                  <div className="font-display text-[15px] font-semibold text-brand-red">{String(tab + 1).padStart(2, '0')}</div>
                  <h3 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold !leading-[1.08] tracking-[-0.03em] !text-[#111]">{tabs[tab].title}</h3>
                  <p className="mt-5 max-w-xl text-lg !leading-relaxed text-[#4a4a4a]">{tabs[tab].body}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <Reveal className="mt-auto pt-6">
              <Link href="/about" className="group inline-flex items-center gap-3 rounded-full bg-[#111] px-8 py-4 text-[14px] font-semibold text-white transition-colors hover:bg-brand-red">
                Discover our story <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:rotate-45" />
              </Link>
            </Reveal>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#e9e4dc] lg:aspect-auto lg:min-h-[480px]">
            <AnimatePresence initial={false}>
              <motion.div
                key={tab}
                className="absolute inset-0"
                initial={{ clipPath: 'inset(0% 0% 0% 100%)', zIndex: 1 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', zIndex: 1 }}
                exit={{ zIndex: 0, transition: { duration: 0.9 } }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              >
                <Image src={tabs[tab].image} alt={tabs[tab].title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 4. disciplines */}
        <div className="mt-32 lg:mt-44">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SplitHeading lines={['Four disciplines,', '*one* roof']} className="font-display text-[clamp(2.2rem,4.2vw,3.75rem)] font-semibold !leading-[1.04] tracking-[-0.035em] !text-[#111]" />
            <Reveal delay={0.15} className="max-w-md text-[17px] text-[#555]">
              Our in-house specialists work side by side on every project, so nothing gets lost between design, construction and fit-out.
            </Reveal>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
            {disciplines.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.08} y={24} className="h-full">
                <div className="group relative h-full bg-[#FAF8F5] p-8 transition-colors duration-500 hover:bg-white lg:p-10">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-red/10 text-brand-red transition-colors duration-500 group-hover:bg-brand-red group-hover:text-white">
                    <d.icon size={24} strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-8 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">{d.title}</h3>
                  <p className="mt-3 text-[16px] !leading-relaxed text-[#5a5a5a]">{d.text}</p>
                  <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-brand-red transition-all duration-500 group-hover:w-full" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 5. team (only when members exist in the CMS) */}
        {showTeam && team.length > 0 && (
          <div className="mt-32 lg:mt-44">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SplitHeading lines={['The people', 'behind the *work*']} className="font-display text-[clamp(2.2rem,4.2vw,3.75rem)] font-semibold !leading-[1.04] tracking-[-0.035em] !text-[#111]" />
              <Link href="/about#team" className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#111]">
                Meet the full team <ArrowUpRight size={17} className="text-brand-red transition-transform duration-300 group-hover:rotate-45" />
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
              {team.slice(0, 4).map((m, i) => (
                <Reveal key={m.name} delay={i * 0.08} y={30}>
                  <div className="group">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#e9e4dc]">
                      {m.image ? (
                        <Image src={m.image} alt={m.name} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                      ) : (
                        <div className="grid h-full w-full place-items-center font-display text-5xl font-semibold text-[#111]/20">
                          {m.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
                        </div>
                      )}
                      {m.linkedin && (
                        <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white text-[#111] opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus:opacity-100">
                          <Linkedin size={16} />
                        </a>
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] !text-[#111]">{m.name}</h3>
                    <p className="text-[15px] text-[#666]">{m.position}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
