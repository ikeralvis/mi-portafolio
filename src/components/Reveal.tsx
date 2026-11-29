'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { easeVercel, viewportOnce } from '@/lib/motion';

type RevealProps = HTMLMotionProps<'div'> & {
  /** Order inside its section: heading 0, text 1, picture 2… (≈70ms apart). */
  order?: number;
  as?: 'div' | 'li' | 'article' | 'header';
};

/**
 * Section entrance: rises 24px with opacity, once, as it enters the
 * viewport. MotionConfig reducedMotion="user" (layout) drops the travel.
 */
export default function Reveal({ order = 0, as = 'div', children, ...rest }: RevealProps) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.8, ease: easeVercel, delay: order * 0.07 }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
