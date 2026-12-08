'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';

type Project = {
  title: string;
  category: string;
  image: string;
  slug: string;
  location?: string;
  year?: string;
};

// alternating card shapes give the grid an editorial rhythm
const SHAPES = ['lg:col-span-7 aspect-[4/3]', 'lg:col-span-5 aspect-[4/5]', 'lg:col-span-5 aspect-[4/5]', 'lg:col-span-7 aspect-[4/3]'];

export default function PortfolioGrid({ projects }: { projects: Project[] }) {
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <LayoutGroup>
        <div className="mb-14 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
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
                  <motion.span layoutId="pf-pill" className="absolute inset-0 rounded-full bg-[#111]" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
                ) : (
                  <span className="absolute inset-0 rounded-full border border-black/15" />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
          <span className="text-[15px] text-[#666]">
            <span className="font-display text-2xl font-semibold text-[#111]">{String(filtered.length).padStart(2, '0')}</span> projects
          </span>
        </div>
      </LayoutGroup>

      <motion.div layout className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={SHAPES[i % SHAPES.length].split(' ')[0]}
            >
              <Link href={`/projects/${p.slug}`} className="group block">
                <div className={`relative overflow-hidden rounded-2xl bg-[#EFEAE2] ${SHAPES[i % SHAPES.length].split(' ')[1]}`}>
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 58vw"
                    className="object-cover transition-transform [transition-duration:1200ms] group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[13px] font-semibold text-[#111] backdrop-blur">{p.category}</span>
                  <span className="absolute bottom-4 right-4 grid h-12 w-12 translate-y-3 place-items-center rounded-full bg-brand-red text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] !text-[#111] transition-colors group-hover:!text-brand-red">{p.title}</h3>
                    {p.location && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[15px] text-[#666]"><MapPin size={14} className="text-brand-red" />{p.location}</p>
                    )}
                  </div>
                  {p.year && <span className="font-display text-[15px] font-semibold text-[#999]">{p.year}</span>}
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
