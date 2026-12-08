'use client';
import Counter from '@/components/motion/Counter';
import Reveal from '@/components/motion/Reveal';
import { useContent } from '@/lib/siteContent';


export default function StatsBand() {
  const c = useContent();
  const stats = [
    { to: c.num('stat_projects'), suffix: '+', label: 'Projects completed' },
    { to: c.num('stat_years'), suffix: '+', label: 'Years of experience' },
    { to: c.num('stat_clients'), suffix: '+', label: 'Happy clients' },
    { to: c.num('stat_team'), suffix: '+', label: 'Professionals' },
  ];
  return (
    <section className="bg-[#FAF8F5] pt-16 lg:pt-24">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-6 sm:px-8 lg:grid-cols-4 lg:px-12">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} y={24} className={`${i % 2 === 1 ? 'border-l border-black/10 pl-6' : ''} ${i === 2 ? 'lg:border-l lg:border-black/10 lg:pl-6' : ''}`}>
            <Counter to={s.to} suffix={s.suffix} className="block font-display text-5xl font-semibold leading-none tracking-[-0.04em] text-[#111] lg:text-7xl" />
            <span className="mt-3 block text-[15px] text-[#666]">{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
