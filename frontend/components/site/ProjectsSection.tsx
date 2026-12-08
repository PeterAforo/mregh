'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { resolveProjectImage } from '@/lib/imageUrl';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const FALLBACK_PROJECTS = [
  { title: 'Accra Business Hub', category: 'Commercial', location: 'Accra, Ghana', image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80', slug: 'accra-business-hub' },
  { title: 'Kumasi Residence Estate', category: 'Residential', location: 'Kumasi, Ghana', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', slug: 'kumasi-residence-estate' },
  { title: 'Takoradi Civil Infrastructure', category: 'Civil Engineering', location: 'Takoradi, Ghana', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80', slug: 'takoradi-civil-infrastructure' },
  { title: 'Tema Industrial Complex', category: 'Commercial', location: 'Tema, Ghana', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80', slug: 'tema-industrial-complex' },
  { title: 'East Legon Villa', category: 'Residential', location: 'East Legon, Accra', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', slug: 'east-legon-villa' },
  { title: 'Cantonments Office Tower', category: 'Architectural Design', location: 'Cantonments, Accra', image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&q=80', slug: 'cantonments-office-tower' },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function ProjectsSection() {
  const [projects, setProjects] = useState<typeof FALLBACK_PROJECTS>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/projects?published=true`)
      .then(r => r.ok ? r.json() : [])
      .then((data: any[]) => {
        if (data && data.length > 0) {
          const mapped = data.slice(0, 6).map(p => ({
            title: p.title,
            category: p.category || 'Construction',
            location: p.location || 'Ghana',
            image: resolveProjectImage(p, FALLBACK_PROJECTS[0].image),
            slug: p.slug,
          }));
          setProjects(mapped);
        } else {
          setProjects(FALLBACK_PROJECTS);
        }
      })
      .catch(() => { setProjects(FALLBACK_PROJECTS); })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-brand-red" />
              <span className="text-brand-red text-sm font-semibold uppercase tracking-widest">Our Portfolio</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black font-display text-charcoal">
              Featured <span className="text-gradient">Projects</span>
            </h2>
          </div>
          <Button asChild variant="outline" className="btn-outline flex-shrink-0">
            <Link href="/projects">All Projects <ArrowRight size={16} /></Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="animate-pulse bg-white border-slate-200 h-80">
                  <div className="h-52 bg-slate-200" />
                  <CardContent className="p-6">
                    <div className="h-4 bg-slate-200 rounded w-20 mb-2" />
                    <div className="h-5 bg-slate-200 rounded w-3/4 mb-2" />
                    <div className="h-3 bg-slate-200 rounded w-1/2" />
                  </CardContent>
                </Card>
              ))
            : projects.map((project, i) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link href={`/projects/${project.slug}`} className="group block h-full">
                  <Card className="h-full overflow-hidden border-slate-200 hover:border-brand-red/30 hover:shadow-lg transition-all duration-300">
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-6">
                      <Badge className="mb-3 bg-brand-red hover:bg-brand-red text-white">
                        {project.category}
                      </Badge>
                      <h3 className="text-charcoal font-bold text-xl font-display mb-2 group-hover:text-brand-red transition-colors duration-300">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2 text-slate-500 text-sm">
                        <MapPin size={14} className="text-brand-red" />
                        {project.location}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
