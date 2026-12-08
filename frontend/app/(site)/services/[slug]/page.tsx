import Image from 'next/image';
import PageHero from '@/components/site/page/PageHero';
import { parseServiceContent } from '@/lib/serviceContent';
import { SERVICE_DEFAULTS } from '@/lib/serviceDefaults';
import Reveal from '@/components/motion/Reveal';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, DraftingCompass, Sofa, Home, Building2, HardHat, Hammer, Landmark, ClipboardList, Armchair, Factory } from 'lucide-react';

const iconMap: Record<string, any> = {
  'architectural-design': DraftingCompass,
  'interior-decoration': Sofa,
  'residential-construction': Home,
  'commercial-construction': Building2,
  'civil-engineering': HardHat,
  'building-renovation': Hammer,
  'real-estate-consultancy': Landmark,
  'project-management': ClipboardList,
  'bespoke-furniture-joinery': Armchair,
  'steel-structures-metal-fabrication': Factory,
};

const services = SERVICE_DEFAULTS;

const fallback = { title: 'Service', tagline: '', description: 'Service details coming soon.', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80', features: [], process: [] };

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function fetchApiService(slug: string) {
  try {
    const res = await fetch(`${API_BASE}/services/${slug}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch { return null; }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const api = await fetchApiService(slug);
  const s = api || services[slug] || fallback;
  return { title: s.title, description: s.description };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const api = await fetchApiService(slug);
  const staticData = services[slug];
  const extra = parseServiceContent(api?.content);
  const s = api
    ? {
        title: api.title,
        tagline: extra?.tagline || staticData?.tagline || '',
        description: api.description || staticData?.description || '',
        image: api.image?.startsWith('http') || api.image?.startsWith('data:') ? api.image : (api.image ? `${API_BASE.replace('/api', '')}/${api.image.replace(/^\//, '')}` : (staticData?.image || fallback.image)),
        features: extra?.features.length ? extra.features : staticData?.features || [],
        process: extra?.process.length ? extra.process : staticData?.process || [],
      }
    : (staticData || { ...fallback, title: slug.replace(/-/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase()) });
  const others = Object.entries(services).filter(([k]) => k !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={s.title}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: s.title }]}
        lines={[s.title]}
        intro={s.tagline || undefined}
        image={s.image}
        imageAlt={s.title}
      >
        <Link href="/contact" className="group mt-8 inline-flex items-center gap-3 rounded-full bg-brand-red px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#111]">
          Get a free quote <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </PageHero>

      <section className="bg-[#FAF8F5] py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 sm:px-8 lg:grid-cols-[1.5fr_1fr] lg:px-12">
          <div>
            <Reveal>
              <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold tracking-[-0.03em] !text-[#111]">About this service</h2>
              <p className="mt-6 text-xl !leading-relaxed text-[#3d3d3d]">{s.description}</p>
            </Reveal>

            {s.features.length > 0 && (
              <div className="mt-16">
                <Reveal>
                  <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold tracking-[-0.03em] !text-[#111]">What&apos;s included</h2>
                </Reveal>
                <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-2">
                  {s.features.map((f: string, i: number) => (
                    <Reveal key={f} delay={(i % 2) * 0.06} y={16} className="h-full">
                      <div className="flex h-full items-start gap-4 bg-white p-6">
                        <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-red/10 text-brand-red"><Check size={15} strokeWidth={3} /></span>
                        <span className="text-[16px] text-[#333]">{f}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {s.process.length > 0 && (
              <div className="mt-16">
                <Reveal>
                  <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold tracking-[-0.03em] !text-[#111]">How we deliver it</h2>
                </Reveal>
                <ol className="mt-8">
                  {s.process.map((step: string, i: number) => (
                    <Reveal key={step} delay={i * 0.05} y={16}>
                      <li className="group flex items-center gap-6 border-b border-black/10 py-5">
                        <span className="font-display text-[15px] font-semibold text-brand-red">{String(i + 1).padStart(2, '0')}</span>
                        <span className="font-display text-xl font-medium tracking-[-0.02em] text-[#111] transition-transform duration-300 group-hover:translate-x-2 sm:text-2xl">{step}</span>
                      </li>
                    </Reveal>
                  ))}
                </ol>
              </div>
            )}
          </div>

          <aside className="lg:pt-2">
            <div className="sticky top-28 space-y-5">
              <div className="rounded-2xl bg-[#111] p-8 text-white">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] !text-white">Planning a project?</h3>
                <p className="mt-3 text-[16px] text-white/70">Tell us what you have in mind and we&apos;ll come back with a clear, no-obligation quote.</p>
                <Link href="/contact" className="group mt-6 inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-white hover:text-[#111]">
                  Start a conversation <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <div className="mt-8 border-t border-white/15 pt-6 text-[15px] text-white/70">
                  <a href="tel:+233502210601" className="block hover:text-white">+233 502 210 601</a>
                  <a href="mailto:info@mregh.com" className="mt-1 block hover:text-white">info@mregh.com</a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-semibold tracking-[-0.035em] !text-[#111]">
              Other <span className="accent-serif text-brand-red">services</span>
            </h2>
            <Link href="/services" className="group inline-flex items-center gap-2 text-[15px] font-semibold text-[#111]">
              <ArrowLeft size={16} className="text-brand-red transition-transform duration-300 group-hover:-translate-x-1" /> All services
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {others.map(([k, o]: [string, any], i: number) => (
              <Reveal key={k} delay={i * 0.08} y={30}>
                <Link href={`/services/${k}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image src={o.image} alt={o.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-[#111] transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
                      <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">{o.title}</h3>
                  <p className="mt-2 text-[16px] text-[#5a5a5a]">{o.tagline}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
