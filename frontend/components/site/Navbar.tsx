'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import Magnetic from '@/components/motion/Magnetic';
import { useContent } from '@/lib/siteContent';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const c = useContent();
  const phone = c.text('contact_phone');
  const phoneHref = `tel:${phone.replace(/[^+\d]/g, '')}`;
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(pathname === '/');

  // glass background once scrolled; hide when scrolling down, show when scrolling up
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 400 && y > prev && !open);
    const hero = pathname === '/' ? document.getElementById('hero') : null;
    setOverHero(!!hero && y < hero.offsetHeight - 120);
  });

  useEffect(() => {
    setOpen(false);
    setOverHero(pathname === '/' && window.scrollY < (document.getElementById('hero')?.offsetHeight ?? 0) - 120);
  }, [pathname]);
  const dark = overHero && !open; // white text over the dark hero imagery
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (window.__lenis) {
      if (open) window.__lenis.stop();
      else window.__lenis.start();
    }
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          dark ? (scrolled ? 'border-b border-white/10 bg-black/25 backdrop-blur-xl' : 'border-b border-transparent bg-transparent') : scrolled || open ? 'border-b border-black/[0.06] bg-[#FAF8F5]/80 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.25)] backdrop-blur-xl' : 'border-b border-transparent bg-[#FAF8F5]/40 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className={`flex items-center justify-between transition-[height] duration-500 ${scrolled ? 'h-20' : 'h-24 lg:h-28'}`}>
            <Link href="/" className="relative z-[61] flex items-center" aria-label="MRE Construction home">
              <div className={`relative transition-all duration-500 ${scrolled ? 'h-14 w-[68px]' : 'h-[76px] w-[92px] lg:h-[92px] lg:w-[111px]'}`}>
                <Image src="/logo/logo.png" alt="MRE Construction" fill sizes="120px" className={`object-contain transition-[filter] duration-500 ${dark ? 'brightness-0 invert' : ''}`} priority />
              </div>
            </Link>

            <div className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative px-4 py-2 text-[13px] font-medium uppercase tracking-[0.2em] transition-colors ${
                    dark ? (isActive(link.href) ? 'text-white' : 'text-white/70 hover:text-white') : isActive(link.href) ? 'text-[#111111]' : 'text-[#111111]/60 hover:text-[#111111]'
                  }`}
                >
                  <span className="relative block overflow-hidden leading-6">
                    <span className="block transition-transform duration-500 group-hover:-translate-y-full">{link.label}</span>
                    <span className="absolute inset-0 block translate-y-full text-brand-red transition-transform duration-500 group-hover:translate-y-0">
                      {link.label}
                    </span>
                  </span>
                  {isActive(link.href) && (
                    <motion.span layoutId="nav-active" className="absolute inset-x-4 -bottom-0.5 h-px bg-brand-red" transition={{ type: 'spring', stiffness: 400, damping: 35 }} />
                  )}
                </Link>
              ))}
            </div>

            <div className="hidden items-center gap-6 lg:flex">
              <a href={phoneHref} className={`flex items-center gap-2 text-[14px] transition-colors ${dark ? 'text-white/80 hover:text-white' : 'text-[#111111]/70 hover:text-[#111111]'}`}>
                <Phone size={14} className="text-brand-red" /> {phone}
              </a>
              <Magnetic>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#111111]"
                >
                  Get Quote <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:rotate-45" />
                </Link>
              </Magnetic>
            </div>

            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className={`relative z-[61] flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${dark ? 'border-white/30 text-white' : 'border-black/15 text-[#111111]'}`}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[49] flex flex-col bg-[#FAF8F5] px-6 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 46px) 48px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 46px) 48px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 46px) 48px)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="flex-1">
              {navLinks.map((link, i) => (
                <div key={link.href} className="overflow-hidden border-b border-black/10">
                  <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                    <Link href={link.href} className="flex items-baseline justify-between py-4">
                      <span className={`font-display text-4xl leading-none ${isActive(link.href) ? 'text-brand-red' : 'text-[#111111]'} font-semibold tracking-[-0.035em]`}>{link.label}</span>
                      <span className="text-xs text-black/30">0{i + 1}</span>
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="space-y-2 text-sm text-[#555]">
              <a href={phoneHref} className="block">{phone}</a>
              <a href={`mailto:${c.text('contact_email')}`} className="block">{c.text('contact_email')}</a>
              <Link href="/contact" className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Get Quote <ArrowUpRight size={14} />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
