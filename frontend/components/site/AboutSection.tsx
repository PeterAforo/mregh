'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const highlights = [
  '15+ years of excellence in Ghana',
  'ISO-certified construction processes',
  'Award-winning architectural designs',
  'Sustainable building practices',
  'End-to-end project management',
  'Post-completion support & warranty',
];

export default function AboutSection() {
  return (
    <section className="py-20 lg:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-slate-100 rounded-full blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80"
                alt="MRE Construction Team at Work"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-navy p-6 rounded-2xl shadow-xl z-10 hidden lg:block">
              <div className="text-white">
                <div className="text-4xl font-black font-display">15+</div>
                <div className="text-slate-300 text-sm uppercase tracking-widest mt-1">Years of Excellence</div>
              </div>
            </div>
            <div className="absolute top-6 -left-6 bg-white border border-slate-200 p-5 rounded-xl shadow-xl z-10 hidden lg:block">
              <div className="text-charcoal">
                <div className="text-3xl font-black font-display text-brand-red">150+</div>
                <div className="text-slate-500 text-xs uppercase tracking-wider mt-1">Projects Delivered</div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-brand-red" />
              <span className="text-brand-red text-sm font-semibold uppercase tracking-widest">Who We Are</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black font-display text-charcoal mb-6 leading-tight">
              Ghana's Premier <br />
              <span className="text-gradient">Construction Partner</span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Founded in Accra, MRE Construction has been the cornerstone of Ghana's built environment for over 15 years. We combine world-class expertise with deep local knowledge to deliver exceptional results across every project.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              From luxury residential villas to landmark commercial towers, our team of architects, engineers, and craftsmen bring unwavering dedication to quality, sustainability, and innovation in every structure we build.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {highlights.map((h, i) => (
                <motion.div
                  key={h}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 size={18} className="text-brand-red flex-shrink-0" />
                  <span className="text-slate-600 text-sm">{h}</span>
                </motion.div>
              ))}
            </div>

            <Button asChild className="btn-primary">
              <Link href="/about">Discover Our Story <ArrowRight size={18} /></Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
