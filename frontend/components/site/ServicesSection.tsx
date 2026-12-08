'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DraftingCompass, Sofa, Home, Building2, HardHat, Hammer, Landmark, ClipboardList, Armchair, Factory, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const FALLBACK_SERVICES = [
  { icon: DraftingCompass, title: 'Architectural Design', slug: 'architectural-design', description: 'Innovative, functional, and aesthetically stunning architectural designs tailored to your vision.' },
  { icon: Sofa, title: 'Interior Decoration', slug: 'interior-decoration', description: 'Transform interiors into beautiful, functional spaces that reflect your personality and style.' },
  { icon: Home, title: 'Residential Construction', slug: 'residential-construction', description: 'Building dream homes for Ghanaian families — from luxury villas to cozy family residences.' },
  { icon: Building2, title: 'Commercial Construction', slug: 'commercial-construction', description: 'Expert construction of offices, hotels, shopping centers, and industrial facilities.' },
  { icon: HardHat, title: 'Civil Engineering', slug: 'civil-engineering', description: 'Roads, bridges, drainage systems, and infrastructure development across Ghana.' },
  { icon: Hammer, title: 'Building Renovation', slug: 'building-renovation', description: 'Revitalizing and retrofitting existing structures with modern upgrades and aesthetics.' },
  { icon: Landmark, title: 'Real Estate Consultancy', slug: 'real-estate-consultancy', description: 'Professional advisory services for smart property investment decisions in Ghana.' },
  { icon: ClipboardList, title: 'Project Management', slug: 'project-management', description: 'End-to-end project management ensuring delivery on time, on budget, to highest standards.' },
  { icon: Armchair, title: 'Bespoke Furniture & Joinery', slug: 'bespoke-furniture-joinery', description: 'Custom-crafted furniture and precision joinery tailored to your space, lifestyle, and aesthetic vision.' },
  { icon: Factory, title: 'Steel Structures & Metal Fabrication', slug: 'steel-structures-metal-fabrication', description: 'Precision engineering of structural steelwork, gates, canopies, and bespoke metal components for any project.' },
];

const ICON_MAP: Record<string, any> = {
  'architectural-design': DraftingCompass, 'interior-decoration': Sofa,
  'residential-construction': Home, 'commercial-construction': Building2,
  'civil-engineering': HardHat, 'building-renovation': Hammer,
  'real-estate-consultancy': Landmark, 'project-management': ClipboardList,
  'bespoke-furniture-joinery': Armchair, 'steel-structures-metal-fabrication': Factory,
};

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function ServicesSection() {
  const [services, setServices] = useState<typeof FALLBACK_SERVICES>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/services?published=true`)
      .then(r => r.ok ? r.json() : [])
      .then((data: any[]) => {
        if (data && data.length > 0) {
          const mapped = data
            .sort((a, b) => a.order - b.order)
            .map((s) => ({
              icon: ICON_MAP[s.slug] || DraftingCompass,
              title: s.title,
              slug: s.slug,
              description: s.description || '',
            }));
          setServices(mapped);
        } else {
          setServices(FALLBACK_SERVICES);
        }
      })
      .catch(() => { setServices(FALLBACK_SERVICES); })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <section className="py-20 lg:py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-brand-red" />
            <span className="text-brand-red text-sm font-semibold uppercase tracking-widest">What We Do</span>
            <div className="h-px w-12 bg-brand-red" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display text-charcoal">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-slate-600 text-lg mt-4 max-w-2xl mx-auto">
            Comprehensive construction and real estate solutions, from architectural design to civil engineering — all under one roof.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => (
                <Card key={i} className="animate-pulse bg-white p-8 border-slate-200">
                  <div className="w-14 h-14 bg-slate-200 rounded-lg mb-6" />
                  <div className="h-5 bg-slate-200 rounded w-3/4 mb-3" />
                  <div className="space-y-2">
                    <div className="h-3 bg-slate-200 rounded w-full" />
                    <div className="h-3 bg-slate-200 rounded w-11/12" />
                    <div className="h-3 bg-slate-200 rounded w-4/5" />
                  </div>
                </Card>
              ))
            : services.map((service, i) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={service.slug}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    <Link href={`/services/${service.slug}`} className="group h-full">
                      <Card className="h-full bg-white border-slate-200 hover:border-brand-red/30 hover:shadow-lg transition-all duration-300 overflow-hidden">
                        <CardContent className="p-8 flex flex-col h-full">
                          <div className="w-14 h-14 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-red group-hover:border-brand-red transition-all duration-300">
                            <Icon size={24} className="text-brand-red group-hover:text-white transition-colors duration-300" />
                          </div>
                          <h3 className="text-charcoal font-bold text-lg mb-3 font-display group-hover:text-brand-red transition-colors duration-300">
                            {service.title}
                          </h3>
                          <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">
                            {service.description}
                          </p>
                          <div className="flex items-center gap-2 text-brand-red text-sm font-semibold group-hover:translate-x-1 transition-transform duration-300">
                            Learn More <ArrowRight size={14} />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline" className="btn-outline">
            <Link href="/services">View All Services <ArrowRight size={16} /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
