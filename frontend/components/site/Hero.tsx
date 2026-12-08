'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80';

const stats = [
  { value: '10+', label: 'Years of Innovation' },
  { value: '150+', label: 'Concepts Evolved' },
  { value: '200+', label: 'Ideas in Motion' },
];

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[800px] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col">
        <div className="flex-1 flex items-center">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="max-w-2xl"
            >
              <h1 className="font-display text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] font-normal tracking-tight mb-6">
                <span className="block">Built from context.</span>
                <span className="block">Designed for permanence.</span>
              </h1>

              <p className="text-white/80 text-base sm:text-lg max-w-md mb-8 leading-relaxed">
                We build with an understanding of context, a focus on function, and a drive for architectural clarity.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button asChild className="btn-white group">
                  <Link href="/contact">
                    Get in Touch
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="btn-outline-white">
                  <Link href="/about">Learn more</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom stats row */}
        <div className="pb-12 lg:pb-16">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
            <div className="flex flex-col lg:flex-row lg:items-end gap-8 lg:gap-16">
              <p className="hidden lg:block text-white/70 text-sm max-w-xs leading-relaxed">
                Designing buildings that respond to real needs and real environments, with a focus on clarity, purpose, and long-term value.
              </p>
              <div className="flex gap-10 sm:gap-16">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl sm:text-4xl font-display font-medium text-white">{stat.value}</div>
                    <div className="text-xs text-white/70 uppercase tracking-wider mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
