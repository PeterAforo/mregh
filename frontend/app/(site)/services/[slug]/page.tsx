import Image from 'next/image';
import PageHero from '@/components/site/page/PageHero';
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

const services: Record<string, any> = {
  'architectural-design': { title: 'Architectural Design', tagline: 'From concept to blueprint — we design structures that inspire.', description: 'Our award-winning architects create innovative, functional, and aesthetically stunning designs that honor both modern sensibility and local Ghanaian culture. We deliver comprehensive documentation from initial concept through to planning approval and construction drawings.', image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80', features: ['Conceptual & schematic design', '3D visualizations & renders', 'Working drawings & specifications', 'Planning & building permit applications', 'Site plans & masterplanning', 'Sustainable / green building design', 'Structural coordination', 'Interior architecture'], process: ['Initial consultation & brief', 'Concept development', '3D visualization & client approval', 'Working drawings', 'Permit submission', 'Construction supervision'] },
  'interior-decoration': { title: 'Interior Decoration', tagline: 'Spaces that reflect your personality and elevate daily life.', description: 'Our interior design team transforms any space into an inspiring environment. Whether a private residence, corporate office, or hospitality venue, we blend functionality with beauty to create interiors that truly reflect your vision.', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80', features: ['Space planning & layout', 'Furniture selection & procurement', 'Colour & material consultation', 'Custom millwork & cabinetry', 'Lighting design & specification', 'Art & accessories curation', 'Project management & installation', 'Soft furnishings & drapery'], process: ['Site survey & brief', 'Mood board & concept', 'Detailed design & specification', 'Procurement', 'Installation & styling', 'Final handover'] },
  'residential-construction': { title: 'Residential Construction', tagline: 'Building dream homes for Ghanaian families.', description: 'We build dream homes across Ghana — from cozy family bungalows to sprawling luxury estates. Every home is constructed with premium materials, skilled craftsmanship, and meticulous attention to quality, safety, and on-time delivery.', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80', features: ['Single-family homes & bungalows', 'Luxury villas & estates', 'Townhouse developments', 'Apartment blocks', 'Site preparation & earthworks', 'Full MEP installation', 'Finishing & external works', 'Post-completion warranty'], process: ['Design brief & planning', 'Site preparation', 'Structural works', 'MEP installation', 'Finishing works', 'Handover & warranty'] },
  'commercial-construction': { title: 'Commercial Construction', tagline: 'Expert delivery of complex commercial projects across Ghana.', description: 'Expert construction of commercial buildings including offices, hotels, shopping centers, schools, and industrial facilities. We deliver complex commercial projects with precision, efficiency, and excellence, meeting the most demanding client and regulatory requirements.', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80', features: ['Office buildings & towers', 'Retail & shopping centers', 'Hotels & hospitality', 'Schools & healthcare facilities', 'Warehouses & industrial', 'Mixed-use developments', 'Fit-out & refurbishment', 'Base build & shell works'], process: ['Pre-construction planning', 'Mobilisation & setup', 'Structural & civil works', 'MEP & specialist installations', 'Finishing & commissioning', 'Testing & handover'] },
  'civil-engineering': { title: 'Civil Engineering', tagline: 'Infrastructure that drives Ghana\'s development forward.', description: 'Comprehensive civil engineering solutions including roads, bridges, drainage systems, water supply infrastructure, and large-scale development projects. We combine deep technical expertise with extensive practical experience on Ghana\'s most challenging infrastructure projects.', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80', features: ['Road construction & rehabilitation', 'Bridge design & construction', 'Drainage & stormwater systems', 'Water supply & sanitation', 'Site development & earthworks', 'Structural engineering', 'Environmental assessment', 'Project management'], process: ['Feasibility study', 'Detailed design', 'Tendering & procurement', 'Construction', 'Testing & commissioning', 'Maintenance handover'] },
  'building-renovation': { title: 'Building Renovation', tagline: 'Breathing new life into existing structures.', description: 'Breathe new life into existing structures with our renovation and retrofitting services. From minor upgrades to complete overhauls, we modernize buildings while preserving their character and ensuring their structural integrity for the next generation.', image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=1200&q=80', features: ['Full building renovation', 'Structural repairs & strengthening', 'Facade upgrades & waterproofing', 'MEP system upgrades', 'Extensions & additions', 'Heritage & conservation works', 'Interior refurbishment', 'Energy efficiency upgrades'], process: ['Condition survey & assessment', 'Design & specification', 'Tender & contractor selection', 'Phased construction', 'Quality inspection', 'Handover'] },
  'real-estate-consultancy': { title: 'Real Estate Consultancy', tagline: 'Expert guidance to navigate Ghana\'s property market.', description: 'Navigate Ghana\'s dynamic real estate market with confidence. Our expert consultants provide market analysis, property valuation, investment advisory, and due diligence services to help you make informed property investment decisions.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80', features: ['Property market analysis', 'Independent valuations', 'Investment advisory & strategy', 'Due diligence & legal coordination', 'Land acquisition support', 'Portfolio management', 'Feasibility studies', 'Developer advisory'], process: ['Initial consultation', 'Market & property research', 'Report & recommendations', 'Transaction support', 'Post-acquisition advisory', 'Portfolio review'] },
  'project-management': { title: 'Project Management', tagline: 'On time, on budget, to the highest standards.', description: 'End-to-end project management ensuring your construction project is delivered on time, within budget, and to the highest quality standards. Our CIOB-certified project managers bring international best practice and deep local knowledge to every engagement.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80', features: ['Project planning & programming', 'Cost management & reporting', 'Schedule control & EVM', 'Quality assurance & inspection', 'Risk identification & mitigation', 'Contractor coordination', 'Client reporting & governance', 'Dispute avoidance & resolution'], process: ['Project initiation & charter', 'Planning & scheduling', 'Procurement management', 'Construction monitoring', 'Change management', 'Closeout & lessons learned'] },
  'bespoke-furniture-joinery': { title: 'Bespoke Furniture & Joinery', tagline: 'Handcrafted pieces built to last a lifetime.', description: 'Our master craftsmen design and manufacture custom furniture and precision joinery for residential and commercial clients across Ghana. Every piece is built to exact specifications using premium-grade timber and materials, combining traditional craftsmanship with contemporary design sensibility.', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80', features: ['Custom kitchen cabinetry & vanities', 'Fitted wardrobes & built-in storage', 'Office desks, shelving & fit-out', 'Solid wood dining & living furniture', 'Decorative joinery & wall panelling', 'Staircases & balustrades', 'Upholstery & soft furnishings', 'Site measurement & installation'], process: ['Design consultation & brief', 'Material selection & sampling', 'Technical drawings & approval', 'Workshop fabrication', 'Quality inspection & finishing', 'Delivery & installation'] },
  'steel-structures-metal-fabrication': { title: 'Steel Structures & Metal Fabrication', tagline: 'Precision-engineered steelwork for every application.', description: 'We engineer, fabricate, and erect structural steelwork and bespoke metal components for construction and industrial projects throughout Ghana. Our in-house fabrication facility delivers precision-cut structural frames, ornamental metalwork, and heavy-duty installations from certified drawings to completed structure.', image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&q=80', features: ['Structural steel frames & portals', 'Security gates, fences & railings', 'Canopies, pergolas & shade structures', 'Industrial staircases & mezzanine platforms', 'Roof trusses & purlins', 'Bespoke architectural metalwork', 'Welding, cutting & surface treatment', 'On-site erection & installation'], process: ['Engineering design & drawings', 'Material procurement & certification', 'Workshop fabrication & QC', 'Surface treatment & coating', 'Logistics & site delivery', 'Erection, alignment & sign-off'] },
};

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
  const s = api
    ? {
        title: api.title,
        tagline: staticData?.tagline || '',
        description: api.description || staticData?.description || '',
        image: api.image?.startsWith('http') ? api.image : (api.image ? `${API_BASE.replace('/api', '')}/${api.image}` : (staticData?.image || fallback.image)),
        features: staticData?.features || [],
        process: staticData?.process || [],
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
