import type { Metadata } from 'next';
import { resolveProjectImage } from '@/lib/imageUrl';
import PortfolioGrid from '@/components/site/PortfolioGrid';
import PageHero from '@/components/site/page/PageHero';

export const metadata: Metadata = {
  title: 'Our Projects',
  description: 'Explore MRE Construction portfolio — 150+ completed projects across Ghana including residential, commercial, civil engineering, and interior design.',
};

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function getProjects() {
  try {
    const res = await fetch(`${API_BASE}/projects?published=true`, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || !data.length) return null;
    return data.map((p: any) => ({
      title: p.title,
      category: p.category || 'Construction',
      location: p.location || 'Ghana',
      year: p.year || '',
      image: resolveProjectImage(p, 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80'),
      slug: p.slug,
      description: p.description || '',
    }));
  } catch { return null; }
}

const STATIC_PROJECTS = [
  { title: 'Accra Business Hub', category: 'Commercial', location: 'Airport City, Accra', year: '2023', image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80', slug: 'accra-business-hub', description: 'A landmark 12-storey commercial complex featuring modern office spaces and retail units.' },
  { title: 'Kumasi Residence Estate', category: 'Residential', location: 'Kumasi, Ashanti Region', year: '2023', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', slug: 'kumasi-residence-estate', description: 'A gated community of 50 luxury townhouses with world-class amenities.' },
  { title: 'Takoradi Bridge Project', category: 'Civil Engineering', location: 'Takoradi, Western Region', year: '2022', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80', slug: 'takoradi-bridge-project', description: 'Major infrastructure bridge spanning 200m over the Pra River.' },
  { title: 'Tema Industrial Complex', category: 'Commercial', location: 'Tema, Greater Accra', year: '2022', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80', slug: 'tema-industrial-complex', description: 'State-of-the-art warehousing and manufacturing facility on 5 acres.' },
  { title: 'East Legon Luxury Villa', category: 'Residential', location: 'East Legon, Accra', year: '2023', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', slug: 'east-legon-villa', description: 'A stunning 7-bedroom luxury villa with pool, gym, and smart home integration.' },
  { title: 'Cantonments Office Tower', category: 'Commercial', location: 'Cantonments, Accra', year: '2021', image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&q=80', slug: 'cantonments-office-tower', description: 'Award-winning 20-storey office tower with LEED gold certification.' },
  { title: 'Osu Boutique Hotel', category: 'Interior Design', location: 'Osu, Accra', year: '2023', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80', slug: 'osu-boutique-hotel', description: 'Full interior fit-out of a 40-room boutique hotel blending African and contemporary aesthetics.' },
  { title: 'Spintex Road Apartments', category: 'Residential', location: 'Spintex, Accra', year: '2022', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80', slug: 'spintex-road-apartments', description: 'Modern 6-storey residential building with 48 units and green spaces.' },
  { title: 'Accra Ring Road Upgrade', category: 'Civil Engineering', location: 'Accra, Ghana', year: '2021', image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80', slug: 'accra-ring-road-upgrade', description: '12km road rehabilitation project including drainage and pedestrian infrastructure.' },
  { title: 'Airport Residential Estate', category: 'Residential', location: 'Airport Hills, Accra', year: '2020', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80', slug: 'airport-residential-estate', description: 'Exclusive 30-unit estate with modern Ghanaian architectural motifs.' },
  { title: 'Makola Market Renovation', category: 'Renovation', location: 'Central Accra', year: '2022', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80', slug: 'makola-market-renovation', description: 'Complete renovation of historic market structure improving safety and capacity.' },
  { title: 'Labadi Beach Hotel Interior', category: 'Interior Design', location: 'Labadi, Accra', year: '2023', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80', slug: 'labadi-beach-hotel-interior', description: 'Comprehensive interior redesign of premier beachfront hotel property.' },
];

export default async function ProjectsPage() {
  const apiProjects = await getProjects();
  const projects = apiProjects || STATIC_PROJECTS;
  return (
    <>
      <PageHero
        eyebrow="Projects"
        lines={['Work that', '*shapes* Ghana']}
        intro="Homes, offices, hotels and infrastructure across Ghana, each designed, engineered and delivered by our own team."
      />
      <section className="bg-[#FAF8F5] pb-28 pt-4 lg:pb-36">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <PortfolioGrid projects={projects} />
        </div>
      </section>
    </>
  );
}
