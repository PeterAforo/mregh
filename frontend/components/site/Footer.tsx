'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUp, ArrowUpRight, Check, Facebook, Instagram, Linkedin, Loader2, Twitter } from 'lucide-react';
import { submitContact } from '@/lib/api';
import Magnetic from '@/components/motion/Magnetic';
import { useContent } from '@/lib/siteContent';

const telHref = (n: string) => `tel:${n.replace(/[^+\d]/g, '')}`;

const services = [
  { label: 'Architectural Design', href: '/services/architectural-design' },
  { label: 'Interior Decoration', href: '/services/interior-decoration' },
  { label: 'Residential Construction', href: '/services/residential-construction' },
  { label: 'Commercial Construction', href: '/services/commercial-construction' },
  { label: 'Civil Engineering', href: '/services/civil-engineering' },
  { label: 'Project Management', href: '/services/project-management' },
];

const quickLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Projects', href: '/projects' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

const projectTypes = ['Residential', 'Commercial', 'Civil / Infrastructure', 'Interior & Joinery', 'Renovation', 'Other'];

// social links come from Settings → Social media; empty ones are hidden
const SOCIALS = [
  { Icon: Facebook, key: 'facebook_url', label: 'Facebook' },
  { Icon: Instagram, key: 'instagram_url', label: 'Instagram' },
  { Icon: Linkedin, key: 'linkedin_url', label: 'LinkedIn' },
  { Icon: Twitter, key: 'twitter_url', label: 'X / Twitter' },
];

/** Short quote form: the shortest path from "interested" to a lead (sends to the existing contact inbox in /admin). */
function QuickQuote() {
  const c = useContent();
  const [form, setForm] = useState({ name: '', email: '', phone: '', type: projectTypes[0], message: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState('sending');
    try {
      await submitContact({
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        subject: `Quote request: ${form.type}`,
        message: form.message || `Quote request for a ${form.type.toLowerCase()} project.`,
      });
      setState('sent');
    } catch {
      setState('error');
    }
  };

  const field = 'w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-[#111] outline-none transition placeholder:text-[#999] focus:border-brand-red focus:ring-4 focus:ring-brand-red/10';

  if (state === 'sent') {
    return (
      <div className="flex h-full flex-col items-start justify-center rounded-3xl bg-white p-10 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)]">
        <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-red text-white"><Check size={26} /></span>
        <h3 className="font-display text-3xl !leading-none !text-[#111] font-semibold tracking-[-0.035em]">Thank you!</h3>
        <p className="mt-3 text-[#555]">Our team will get back to you within one business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-3xl bg-white p-7 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)] sm:p-10">
      <h3 className="font-display text-2xl !leading-none !text-[#111] font-semibold tracking-[-0.035em]">Request a free quote</h3>
      <p className="mb-6 mt-2 text-sm text-[#777]">Tell us a little about your project. It takes 30 seconds.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <input required maxLength={100} placeholder="Your name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input required type="email" placeholder="Email address" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input maxLength={20} placeholder="Phone (optional)" className={field} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <select className={field} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} aria-label="Project type">
          {projectTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
        <textarea maxLength={2000} rows={3} placeholder="Location, size, timeline… (optional)" className={`${field} sm:col-span-2`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === 'sending'}
          className="group inline-flex items-center gap-3 rounded-full bg-brand-red px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#111] disabled:opacity-60"
        >
          {state === 'sending' ? <Loader2 size={16} className="animate-spin" /> : null}
          Get my quote
          <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
        </button>
        {state === 'error' && <span className="text-sm text-brand-red">Something went wrong. Please call {c.text('contact_phone')}.</span>}
      </div>
    </form>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const c = useContent();
  const phones = [c.text('contact_phone'), c.text('contact_phone_2')].filter(Boolean);
  const socials = SOCIALS.map((s) => ({ ...s, href: c.text(s.key) })).filter((s) => s.href);
  const showCta = pathname !== '/contact'; // the contact page has its own form
  const toTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-[#EFEAE2] text-[#111]">
      {/* closing call to action + quick quote */}
      {showCta && (
      <div className="mx-auto max-w-7xl px-6 pt-24 sm:px-8 lg:px-12 lg:pt-32">
        <div className="grid items-center gap-12 border-b border-black/10 pb-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.35em] text-brand-red">Let&apos;s build something extraordinary together</p>
            <h2 className="font-display text-5xl !leading-[1] !text-[#111] sm:text-6xl lg:text-7xl font-semibold tracking-[-0.035em]">
              Ready to start <br /> your <span className="text-stroke">project?</span>
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Magnetic>
                <a href={telHref(c.text('contact_phone'))} className="inline-flex items-center gap-3 rounded-full border border-black/15 bg-white px-7 py-4 text-sm font-semibold text-[#111] transition-colors hover:border-[#111]">
                  Call {c.text('contact_phone')}
                </a>
              </Magnetic>
              <a href={`mailto:${c.text('contact_email')}`} className="hover-underline text-sm font-semibold text-[#111]">{c.text('contact_email')}</a>
            </div>
          </div>
          <QuickQuote />
        </div>
      </div>
      )}

      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="mb-6 inline-block" aria-label="MRE Construction home">
              <div className="relative h-24 w-[116px]">
                <Image src="/logo/logo.png" alt="MRE Construction" fill sizes="120px" className="object-contain" />
              </div>
            </Link>
            <p className="mb-8 max-w-xs text-sm leading-7 text-[#555]">
              Building creative communities across Ghana and West Africa since 2009. Architecture, construction and engineering under one roof.
            </p>
            {socials.length > 0 && <div className="flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#333] transition-all duration-300 hover:-translate-y-1 hover:border-brand-red hover:bg-brand-red hover:text-white"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>}
          </div>

          <div>
            <h6 className="mb-6 text-[12px] font-semibold uppercase tracking-[0.3em] text-brand-red">Services</h6>
            <ul className="space-y-3">
              {services.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover-underline text-sm text-[#444] transition-colors hover:text-[#111]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className="mb-6 text-[12px] font-semibold uppercase tracking-[0.3em] text-brand-red">Company</h6>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover-underline text-sm text-[#444] transition-colors hover:text-[#111]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className="mb-6 text-[12px] font-semibold uppercase tracking-[0.3em] text-brand-red">Visit us</h6>
            <address className="space-y-3 text-sm not-italic leading-7 text-[#444]">
              <p>{c.lines('contact_address').join(', ')}</p>
              <p>
                {phones.map((p) => (
                  <a key={p} href={telHref(p)} className="block hover:text-[#111]">{p}</a>
                ))}
              </p>
              <p className="text-[#777]">
                {c.lines('opening_hours').map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </p>
            </address>
          </div>
        </div>
      </div>

      {/* giant wordmark */}
      <div aria-hidden className="pointer-events-none select-none px-4 text-center font-display text-[22vw] uppercase leading-[0.75] text-black/[0.04]">
        MRE
      </div>

      <div className="border-t border-black/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-[#777] sm:flex-row sm:px-8 lg:px-12">
          <p>© {new Date().getFullYear()} MRE Construction. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#111]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#111]">Terms of Service</Link>
            <button
              onClick={toTop}
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#333] transition-all hover:-translate-y-1 hover:border-brand-red hover:text-brand-red"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
