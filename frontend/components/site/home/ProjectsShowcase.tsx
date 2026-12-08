'use client';
import { useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MapPin } from 'lucide-react';
import SplitHeading from '@/components/motion/SplitHeading';
import { useProjects } from './data';

/**
 * Featured projects. On desktop the section pins and the cards slide
 * sideways as you scroll down; on phones it becomes a swipeable row.
 */
export default function ProjectsShowcase() {
  const projects = useProjects();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current;
      const sec = section.current;
      if (!el || !sec) return;
      const distance = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sec,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      // subtle parallax on each image while the row moves
      el.querySelectorAll<HTMLElement>('[data-parallax]').forEach((img) => {
        gsap.fromTo(img, { xPercent: -8 }, {
          xPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: img, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, [projects]);

  return (
    <section ref={section} className="relative overflow-hidden bg-white py-24 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
      <div className="mx-auto mb-12 flex w-full max-w-7xl flex-col justify-between gap-6 px-6 sm:px-8 lg:mb-14 lg:flex-row lg:items-end lg:px-12">
        <div>
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-12 bg-brand-red" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.35em] text-brand-red">Our portfolio</span>
          </div>
          <SplitHeading lines={['Featured *projects*']} className="font-display text-[clamp(2.34rem,5.46vw,5.07rem)] font-semibold !leading-[1.02] !text-[#111111] tracking-[-0.035em]" />
        </div>
        <Link href="/projects" className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.2em] text-[#111111]">
          <span className="hover-underline">All projects</span>
          <ArrowUpRight size={16} className="text-brand-red transition-transform duration-300 group-hover:rotate-45" />
        </Link>
      </div>

      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 sm:px-8 lg:snap-none lg:overflow-visible lg:pb-0 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))] lg:pr-12 [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: 'none' }}
      >
        {projects.map((p, i) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="group relative h-[62vh] max-h-[560px] min-h-[380px] w-[82vw] shrink-0 snap-start overflow-hidden rounded-2xl sm:w-[60vw] lg:w-[38vw]"
          >
            <div data-parallax className="absolute inset-[-10%]">
              <Image
                src={p.image}
                alt={p.title}
                fill
                sizes="(max-width: 1024px) 82vw, 40vw"
                className="object-cover transition-transform [transition-duration:1200ms] group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <span className="absolute left-6 top-6 font-display text-6xl leading-none text-white/20 font-semibold tracking-[-0.035em]">{String(i + 1).padStart(2, '0')}</span>
            <span className="absolute right-6 top-6 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0A0A0A] opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100">
              <ArrowUpRight size={20} />
            </span>
            <div className="absolute inset-x-0 bottom-0 p-7">
              <span className="mb-3 inline-block rounded-full bg-brand-red px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">{p.category}</span>
              <h3 className="font-display text-3xl !leading-none !text-white font-semibold tracking-[-0.035em]">{p.title}</h3>
              <p className="mt-2 flex items-center gap-2 text-sm text-white/60">
                <MapPin size={14} className="text-[#bfa065]" /> {p.location}
              </p>
            </div>
          </Link>
        ))}
        {/* end card */}
        <Link
          href="/projects"
          className="group flex h-[62vh] max-h-[560px] min-h-[380px] w-[60vw] shrink-0 snap-start flex-col items-center justify-center rounded-2xl border border-black/10 bg-white text-[#111] transition-colors hover:border-brand-red sm:w-[40vw] lg:w-[24vw]"
        >
          <span className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-brand-red text-white transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
            <ArrowUpRight size={28} />
          </span>
          <span className="font-display text-2xl font-semibold tracking-[-0.035em]">View all projects</span>
        </Link>
      </div>
    </section>
  );
}
