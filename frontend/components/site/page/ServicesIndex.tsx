'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export type ServiceItem = { title: string; slug: string; description: string; features: string[]; image: string };

/* Services list with a sticky image on desktop that changes to the service
   currently in view; on phones each service carries its own image. */
export default function ServicesIndex({ services }: { services: ServiceItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[#FAF8F5] py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:px-12">
        {/* sticky image (desktop) */}
        <div className="hidden lg:block">
          <div className="sticky top-28 h-[calc(100vh-9rem)] overflow-hidden rounded-2xl bg-[#EFEAE2]">
            <AnimatePresence initial={false}>
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ clipPath: 'inset(100% 0% 0% 0%)', zIndex: 1 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', zIndex: 1 }}
                exit={{ zIndex: 0, transition: { duration: 0.8 } }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              >
                <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}>
                  <Image src={services[active].image} alt={services[active].title} fill sizes="45vw" className="object-cover" />
                </motion.div>
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/60 to-transparent p-8">
              <div className="font-display text-[15px] font-semibold text-white/70">
                {String(active + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
              </div>
              <div className="mt-1 font-display text-3xl font-semibold tracking-[-0.03em] text-white">{services[active].title}</div>
            </div>
          </div>
        </div>

        {/* list */}
        <div>
          {services.map((s, i) => (
            <motion.article
              key={s.slug}
              id={s.slug}
              onViewportEnter={() => setActive(i)}
              viewport={{ margin: '-45% 0px -45% 0px' }}
              className="scroll-mt-32 border-t border-black/10 py-12 first:border-t-0 first:pt-0 lg:py-16"
            >
              <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-2xl lg:hidden">
                <Image src={s.image} alt={s.title} fill sizes="100vw" className="object-cover" />
              </div>
              <div className={`font-display text-[15px] font-semibold transition-colors duration-500 ${active === i ? 'text-brand-red' : 'text-[#999]'}`}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <h2 className={`mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold !leading-[1.05] tracking-[-0.035em] transition-colors duration-500 ${active === i ? '!text-[#111]' : 'lg:!text-[#111]/40 !text-[#111]'}`}>
                {s.title}
              </h2>
              <p className="mt-5 max-w-xl text-[17px] !leading-relaxed text-[#4a4a4a]">{s.description}</p>
              {s.features.length > 0 && (
                <ul className="mt-7 flex flex-wrap gap-2">
                  {s.features.map((f) => (
                    <li key={f} className="rounded-full border border-black/10 bg-white px-4 py-2 text-[14px] text-[#333]">{f}</li>
                  ))}
                </ul>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/services/${s.slug}`} className="group inline-flex items-center gap-2 rounded-full bg-[#111] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-brand-red">
                  Learn more <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                </Link>
                <Link href="/contact" className="inline-flex items-center rounded-full border border-black/15 px-6 py-3.5 text-[14px] font-semibold text-[#111] transition-colors hover:border-[#111]">
                  Get a quote
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
