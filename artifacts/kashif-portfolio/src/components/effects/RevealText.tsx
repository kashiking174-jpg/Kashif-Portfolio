import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'span';
}

export function RevealText({
  children,
  className = '',
  delay = 0,
  as = 'div',
}: RevealTextProps) {
  const Wrapper = as;
  return (
    <Wrapper className="overflow-hidden inline-block w-full">
      <motion.div
        initial={{ y: '110%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    </Wrapper>
  );
}
