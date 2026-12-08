'use client';
import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin red bar at the top of the page showing how far you've scrolled. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-brand-red to-[#bfa065]" style={{ scaleX }} />;
}
