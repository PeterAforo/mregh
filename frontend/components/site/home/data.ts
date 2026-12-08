'use client';
import { useEffect, useState } from 'react';
import { resolveImageUrl, resolveProjectImage, formatDate } from '@/lib/imageUrl';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

/** Fetch published CMS items; fall back to built-in content when the API is empty or offline. */
function useCms<T>(path: string, map: (data: any[]) => T[], fallback: T[]) {
  const [items, setItems] = useState<T[]>(fallback);
  useEffect(() => {
    let cancelled = false;
    fetch(`${API_BASE}${path}`)
      .then((r) => (r.ok ? r.json() : []))
      .then((data: any[]) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) setItems(map(data));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);
  return items;
}

/* ---------------- Services ---------------- */
export type Service = { title: string; slug: string; description: string };
export const FALLBACK_SERVICES: Service[] = [
  { title: 'Architectural Design', slug: 'architectural-design', description: 'Innovative, functional, and aesthetically stunning architectural designs tailored to your vision.' },
  { title: 'Interior Decoration', slug: 'interior-decoration', description: 'Transform interiors into beautiful, functional spaces that reflect your personality and style.' },
  { title: 'Residential Construction', slug: 'residential-construction', description: 'Building dream homes for Ghanaian families, from luxury villas to cozy family residences.' },
  { title: 'Commercial Construction', slug: 'commercial-construction', description: 'Expert construction of offices, hotels, shopping centers, and industrial facilities.' },
  { title: 'Civil Engineering', slug: 'civil-engineering', description: 'Roads, bridges, drainage systems, and infrastructure development across Ghana.' },
  { title: 'Building Renovation', slug: 'building-renovation', description: 'Revitalizing and retrofitting existing structures with modern upgrades and aesthetics.' },
  { title: 'Real Estate Consultancy', slug: 'real-estate-consultancy', description: 'Professional advisory services for smart property investment decisions in Ghana.' },
  { title: 'Project Management', slug: 'project-management', description: 'End-to-end project management ensuring delivery on time, on budget, to the highest standards.' },
  { title: 'Bespoke Furniture & Joinery', slug: 'bespoke-furniture-joinery', description: 'Custom-crafted furniture and precision joinery tailored to your space, lifestyle, and aesthetic vision.' },
  { title: 'Steel Structures & Metal Fabrication', slug: 'steel-structures-metal-fabrication', description: 'Precision structural steelwork, gates, canopies, and bespoke metal components for any project.' },
];
export const useServices = () =>
  useCms<Service>(
    '/services?published=true',
    (d) =>
      d
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((s) => ({ title: s.title, slug: s.slug, description: s.shortDescription || s.description || '' })),
    FALLBACK_SERVICES,
  );

/* ---------------- Projects ---------------- */
export type Project = { title: string; slug: string; category: string; location: string; image: string };
export const FALLBACK_PROJECTS: Project[] = [
  { title: 'Accra Business Hub', category: 'Commercial', location: 'Accra, Ghana', image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&q=80', slug: 'accra-business-hub' },
  { title: 'Kumasi Residence Estate', category: 'Residential', location: 'Kumasi, Ghana', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=80', slug: 'kumasi-residence-estate' },
  { title: 'Takoradi Civil Infrastructure', category: 'Civil Engineering', location: 'Takoradi, Ghana', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=80', slug: 'takoradi-civil-infrastructure' },
  { title: 'Tema Industrial Complex', category: 'Commercial', location: 'Tema, Ghana', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1400&q=80', slug: 'tema-industrial-complex' },
  { title: 'East Legon Villa', category: 'Residential', location: 'East Legon, Accra', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1400&q=80', slug: 'east-legon-villa' },
  { title: 'Cantonments Office Tower', category: 'Architectural Design', location: 'Cantonments, Accra', image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=1400&q=80', slug: 'cantonments-office-tower' },
];
export const useProjects = () =>
  useCms<Project>(
    '/projects?published=true',
    (d) =>
      d.slice(0, 6).map((p) => ({
        title: p.title,
        slug: p.slug,
        category: p.category || 'Construction',
        location: p.location || 'Ghana',
        image: resolveProjectImage(p, FALLBACK_PROJECTS[0].image),
      })),
    FALLBACK_PROJECTS,
  );

/* ---------------- Testimonials ---------------- */
export type Testimonial = { name: string; position: string; content: string; image: string };
export const FALLBACK_TESTIMONIALS: Testimonial[] = [
  { name: 'Kwame Asante', position: 'CEO, Asante Group Ltd', content: 'MRE Construction delivered our office complex ahead of schedule and beyond our expectations. The quality of workmanship is exceptional. Highly recommended!', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' },
  { name: 'Abena Mensah', position: 'Property Developer', content: 'Working with MRE was a pleasure from start to finish. Their architectural team understood our vision perfectly and the interior decoration was stunning.', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
  { name: 'Kojo Boateng', position: 'Director, Boateng Construction Co.', content: 'Their civil engineering expertise is top-notch. The infrastructure project was completed efficiently and the quality is outstanding.', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' },
  { name: 'Efua Darko', position: 'Homeowner, Accra', content: 'My dream home was built by MRE Construction and it exceeded all my expectations. The team was professional, communicative, and delivered a beautiful home.', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
];
export const useTestimonials = () =>
  useCms<Testimonial>(
    '/testimonials?published=true',
    (d) =>
      d
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((t) => ({
          name: t.name,
          position: [t.position, t.company].filter(Boolean).join(', '),
          content: t.content,
          image: resolveImageUrl(t.image, FALLBACK_TESTIMONIALS[0].image),
        })),
    FALLBACK_TESTIMONIALS,
  );

/* ---------------- Blog ---------------- */
export type Post = { title: string; slug: string; excerpt: string; image: string; date: string; category: string };
export const FALLBACK_POSTS: Post[] = [
  { title: 'The Future of Sustainable Construction in Ghana', excerpt: "Exploring how green building practices are reshaping Ghana's construction landscape and driving economic growth.", image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1000&q=80', date: 'Mar 15, 2024', category: 'Sustainability', slug: 'sustainable-construction-ghana' },
  { title: "5 Architectural Trends Transforming Accra's Skyline", excerpt: "From smart buildings to mixed-use developments, discover the architectural innovations changing Accra's urban fabric.", image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1000&q=80', date: 'Feb 28, 2024', category: 'Architecture', slug: 'architectural-trends-accra' },
  { title: 'Interior Design Tips for Tropical Homes in Ghana', excerpt: "Expert advice on creating beautiful, functional interiors that work with Ghana's tropical climate and vibrant culture.", image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80', date: 'Feb 10, 2024', category: 'Interior Design', slug: 'interior-design-tips-ghana' },
];
export const usePosts = () =>
  useCms<Post>(
    '/blog?published=true',
    (d) =>
      d.slice(0, 3).map((p) => ({
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt || '',
        image: resolveImageUrl(p.coverImage, FALLBACK_POSTS[0].image),
        date: formatDate(p.publishedAt || p.createdAt),
        category: p.category || 'News',
      })),
    FALLBACK_POSTS,
  );

/* ---------------- Team (CMS only: no placeholder people) ---------------- */
export type TeamMember = { name: string; position: string; image: string; linkedin?: string };
export const useTeam = () =>
  useCms<TeamMember>(
    '/team',
    (d) =>
      d
        .filter((m) => m.published !== false)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((m) => ({ name: m.name, position: m.position || '', image: m.image ? resolveImageUrl(m.image, '') : '', linkedin: m.linkedin || undefined })),
    [],
  );
