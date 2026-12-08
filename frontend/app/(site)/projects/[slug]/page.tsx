import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import PageHero from '@/components/site/page/PageHero';
import Reveal from '@/components/motion/Reveal';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

const projects: Record<string, any> = {
  'accra-business-hub': { title: 'Accra Business Hub', category: 'Commercial', location: 'Airport City, Accra', year: '2023', client: 'Asante Group Ltd', duration: '18 months', image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80', description: 'A landmark 12-storey commercial complex featuring modern office spaces, retail units, and a state-of-the-art conference center. Designed to LEED Silver standards with smart building technology throughout.', features: ['12-storey commercial tower', 'LEED Silver certified', 'Smart building automation', '50,000 sqm gross floor area', 'Underground parking for 400 vehicles', 'Grade-A office fit-out'], images: ['https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80', 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&q=80', 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80'] },
  'kumasi-residence-estate': { title: 'Kumasi Residence Estate', category: 'Residential', location: 'Kumasi, Ashanti Region', year: '2023', client: 'Private Developer', duration: '24 months', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80', description: 'A gated community of 50 luxury townhouses with world-class amenities including a swimming pool, gym, and landscaped gardens. Each unit features 4 bedrooms, smart home integration, and high-end finishes.', features: ['50 luxury townhouses', 'Gated community with 24/7 security', 'Communal pool and gym', 'Smart home integration', 'Landscaped gardens', 'Underground utilities'], images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80'] },
  'east-legon-villa': { title: 'East Legon Luxury Villa', category: 'Residential', location: 'East Legon, Accra', year: '2023', client: 'Private Client', duration: '14 months', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80', description: 'A stunning 7-bedroom luxury villa with infinity pool, home gym, cinema room, and comprehensive smart home system. Built to the highest international standards with imported Italian marble and custom millwork throughout.', features: ['7 bedrooms, 8 bathrooms', 'Infinity pool and jacuzzi', 'Home cinema and gym', 'Full smart home system', 'Italian marble finishes', 'Landscaped 1-acre plot'], images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80'] },
};

const fallback = { title: 'Project', category: 'Construction', location: 'Ghana', year: '2024', client: 'Private Client', duration: 'Ongoing', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80', description: 'Project details coming soon.', features: [], images: [] };

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
const UPLOADS_BASE = API_BASE.replace('/api', '');

async function fetchApiProject(slug: string) {
  try {
    const res = await fetch(`${API_BASE}/projects/${slug}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const d = await res.json();
    let imgs: string[] = [];
    try { imgs = JSON.parse(d.images || '[]'); } catch {}
    const resolveImg = (src: string | null) => !src ? '' : src.startsWith('http') || src.startsWith('data:') ? src : `${UPLOADS_BASE}/${src}`;
    return {
      title: d.title,
      category: d.category || 'Construction',
      location: d.location || 'Ghana',
      year: d.year || '',
      client: d.client || 'Private Client',
      duration: '',
      image: resolveImg(d.coverImage || imgs[0]) || fallback.image,
      description: d.description || '',
      features: d.content ? d.content.split('\n').filter(Boolean).slice(0, 6) : [],
      images: imgs.map(resolveImg).filter(Boolean),
    };
  } catch { return null; }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const api = await fetchApiProject(slug);
  const p = api || projects[slug] || fallback;
  return { title: p.title, description: p.description };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const api = await fetchApiProject(slug);
  const p = api || projects[slug] || { ...fallback, title: slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) };

  const facts = [
    { label: 'Category', value: p.category },
    { label: 'Location', value: p.location },
    { label: 'Year', value: p.year },
    { label: 'Client', value: p.client },
    { label: 'Duration', value: p.duration },
  ].filter((f) => f.value);
  const gallery: string[] = (p.images ?? []).slice(1);

  return (
    <>
      <PageHero
        eyebrow={p.title}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects' }, { label: p.title }]}
        lines={[p.title]}
        image={p.image}
        imageAlt={p.title}
      >
        <dl className="grid grid-cols-2 gap-x-8 gap-y-5 border-t border-black/10 pt-6">
          {facts.slice(0, 4).map((f) => (
            <div key={f.label}>
              <dt className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#888]">{f.label}</dt>
              <dd className="mt-1 text-[17px] font-medium text-[#111]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="bg-[#FAF8F5] py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:px-12">
          <Reveal>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-semibold !leading-[1.05] tracking-[-0.035em] !text-[#111]">
              Project <span className="accent-serif text-brand-red">overview</span>
            </h2>
          </Reveal>
          <div>
            <Reveal delay={0.1}>
              <p className="text-xl !leading-relaxed text-[#3d3d3d] sm:text-2xl">{p.description}</p>
            </Reveal>
            {p.features.length > 0 && (
              <ul className="mt-12 grid gap-x-8 sm:grid-cols-2">
                {p.features.map((f: string, i: number) => (
                  <Reveal key={f} delay={(i % 2) * 0.06} y={16}>
                    <li className="flex items-start gap-3 border-b border-black/10 py-4">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-red/10 text-brand-red"><Check size={13} strokeWidth={3} /></span>
                      <span className="text-[16px] text-[#333]">{f}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
        </div>

        {gallery.length > 0 && (
          <div className="mx-auto mt-24 max-w-7xl px-6 sm:px-8 lg:px-12">
            <div className="grid gap-5 sm:grid-cols-2">
              {gallery.map((img, i) => (
                <Reveal key={i} delay={(i % 2) * 0.08} y={30} className={i % 3 === 0 ? 'sm:col-span-2' : ''}>
                  <div className={`relative overflow-hidden rounded-2xl ${i % 3 === 0 ? 'aspect-[16/8]' : 'aspect-[4/3]'}`}>
                    <Image src={img} alt={`${p.title} ${i + 2}`} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition-transform duration-700 hover:scale-105" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 sm:px-8 md:flex-row md:items-center lg:px-12">
          <Link href="/projects" className="group inline-flex items-center gap-3 text-[16px] font-semibold text-[#111]">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-black/15 transition-colors group-hover:border-[#111]"><ArrowLeft size={18} /></span>
            All projects
          </Link>
          <Link href="/contact" className="group inline-flex items-center gap-3 rounded-full bg-brand-red px-8 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#111]">
            Start a similar project <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}
