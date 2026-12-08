'use client';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

/* Page transition: a blueprint-grid layer is "scanned" away by a glowing red
   laser line, while the new page resolves from a soft blur into focus.
   Quick (under a second) and skipped entirely for reduced-motion users. */
const EASE = [0.65, 0, 0.35, 1] as const;
const SCAN = { duration: 0.75, delay: 0.1, ease: EASE };

export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const label = pathname === '/' ? 'HOME' : pathname.split('/').filter(Boolean).join(' / ').replace(/-/g, ' ').toUpperCase();

  return (
    <>
      {/* blueprint layer, wiped from the top by the scan line */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[80] bg-[#FAF8F5] motion-reduce:hidden"
        style={{
          backgroundImage:
            'linear-gradient(rgba(204,0,0,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(204,0,0,0.10) 1px, transparent 1px), linear-gradient(rgba(17,17,17,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(17,17,17,0.05) 1px, transparent 1px)',
          backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px',
        }}
        initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        animate={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        transition={SCAN}
      >
        {/* corner brackets */}
        {['left-6 top-6 border-l-2 border-t-2', 'right-6 top-6 border-r-2 border-t-2', 'bottom-6 left-6 border-b-2 border-l-2', 'bottom-6 right-6 border-b-2 border-r-2'].map((c) => (
          <span key={c} className={`absolute h-8 w-8 border-brand-red ${c}`} />
        ))}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 font-mono text-[12px] tracking-[0.35em] text-[#111]/70"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.3, delay: 0.25 }}
        >
          <span className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-red" />
            MRE / {label}
          </span>
        </motion.div>
      </motion.div>

      {/* laser scan line */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 z-[81] h-[2px] bg-brand-red shadow-[0_0_18px_4px_rgba(204,0,0,0.55)] motion-reduce:hidden"
        initial={{ top: '0%', opacity: 1 }}
        animate={{ top: '100%', opacity: [1, 1, 0] }}
        transition={{ ...SCAN, opacity: { duration: SCAN.duration, delay: SCAN.delay, times: [0, 0.85, 1] } }}
      />

      {/* page content resolves into focus */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.985 }}
        animate={{ opacity: 1, filter: 'blur(0px)', scale: 1, transitionEnd: { filter: 'none', transform: 'none' } }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="origin-top"
      >
        {children}
      </motion.div>
    </>
  );
}
