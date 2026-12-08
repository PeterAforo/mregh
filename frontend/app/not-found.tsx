import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: '404: Page not found',
  description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#FAF8F5]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(17,17,17,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,0.04)_1px,transparent_1px)] bg-[size:72px_72px]" />
      <header className="relative mx-auto w-full max-w-7xl px-6 py-8 sm:px-8 lg:px-12">
        <Link href="/" aria-label="MRE Construction home" className="relative block h-[76px] w-[92px]">
          <Image src="/logo/logo.png" alt="MRE Construction" fill sizes="100px" className="object-contain" />
        </Link>
      </header>
      <main className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-24 sm:px-8 lg:px-12">
        <div aria-hidden className="select-none font-display text-[clamp(8rem,28vw,22rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:2px_#CC0000]">404</div>
        <h1 className="mt-8 max-w-2xl font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold !leading-[1.02] tracking-[-0.04em] !text-[#0A0A0A]">
          This page is still <span className="accent-serif text-brand-red">under construction</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg text-[#555]">The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on solid ground.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/" className="group inline-flex items-center gap-3 rounded-full bg-brand-red px-8 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#111]">
            <ArrowLeft size={17} className="transition-transform duration-300 group-hover:-translate-x-1" /> Back to home
          </Link>
          <Link href="/contact" className="inline-flex items-center rounded-full border border-black/15 px-8 py-4 text-[15px] font-semibold text-[#111] transition-colors hover:border-[#111]">
            Contact us
          </Link>
        </div>
      </main>
    </div>
  );
}
