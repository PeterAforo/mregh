'use client';
import Image from 'next/image';
import { Linkedin } from 'lucide-react';
import SplitHeading from '@/components/motion/SplitHeading';
import Reveal from '@/components/motion/Reveal';
import { useTeam } from '@/components/site/home/data';
import { Eyebrow } from './PageHero';

/** Full team grid from the CMS (/team). Renders nothing until members are added in the admin. */
export default function TeamGrid() {
  const team = useTeam();
  if (team.length === 0) return null;
  return (
    <section id="team" className="bg-white py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <Eyebrow>Our people</Eyebrow>
        <SplitHeading lines={['The team behind', 'the *work*']} className="font-display text-[clamp(2.4rem,4.8vw,4.25rem)] font-semibold !leading-[1.02] tracking-[-0.035em] !text-[#111]" />
        <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={(i % 4) * 0.08} y={30}>
              <div className="group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#EFEAE2]">
                  {m.image ? (
                    <Image src={m.image} alt={m.name} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                  ) : (
                    <div className="grid h-full w-full place-items-center font-display text-5xl font-semibold text-[#111]/20">
                      {m.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
                    </div>
                  )}
                  {m.linkedin && (
                    <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white text-[#111] opacity-0 transition-opacity duration-300 focus:opacity-100 group-hover:opacity-100">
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
    </section>
  );
}
