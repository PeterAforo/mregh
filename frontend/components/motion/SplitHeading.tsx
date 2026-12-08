'use client';
import { motion } from 'framer-motion';
import { createElement } from 'react';

type Props = {
  /** Lines of the heading. Wrap a word in *asterisks* to highlight it. */
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  highlightClassName?: string;
  delay?: number;
  /** animate on mount instead of when scrolled into view */
  immediate?: boolean;
};

/** Heading whose words slide up from behind a mask, one after another. */
export default function SplitHeading({ lines, as = 'h2', className, highlightClassName = 'accent-serif text-brand-red pr-[0.06em]', delay = 0, immediate = false }: Props) {
  let wordIndex = 0;
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '-60px' } };

  return createElement(
    as,
    { className },
    <motion.span className="block" initial="hidden" {...trigger}>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(' ').map((word, wi) => {
            const highlight = word.startsWith('*') && word.endsWith('*');
            const text = highlight ? word.slice(1, -1) : word;
            const i = wordIndex++;
            return (
              <span key={wi} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                <motion.span
                  className={`inline-block ${highlight ? highlightClassName : ''}`}
                  variants={{
                    hidden: { y: '110%', rotate: 4 },
                    show: { y: '0%', rotate: 0, transition: { duration: 1, delay: delay + i * 0.07, ease: [0.16, 1, 0.3, 1] } },
                  }}
                >
                  {text}
                </motion.span>
                {wi < line.split(' ').length - 1 && ' '}
              </span>
            );
          })}
        </span>
      ))}
    </motion.span>,
  );
}
