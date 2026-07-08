import { motion } from 'framer-motion';

interface FloatingShapesProps {
  variant?: 'default' | 'reverse';
  className?: string;
}

export function FloatingShapes({
  variant = 'default',
  className = '',
}: FloatingShapesProps) {
  const dir = variant === 'reverse' ? -1 : 1;

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <motion.div
        animate={{ y: [0, 18 * dir, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[15%] left-[6%] w-14 h-14 rounded-2xl glass-panel border-primary/20 hidden md:block"
      />
      <motion.div
        animate={{ y: [0, -22 * dir, 0], rotate: [0, -10, 0] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.6,
        }}
        className="absolute bottom-[20%] right-[8%] w-20 h-20 rounded-full glass-panel border-accent/20 hidden md:block"
      />
      <motion.div
        animate={{ y: [0, 12 * dir, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.2,
        }}
        className="absolute top-[55%] right-[18%] w-8 h-8 rounded-lg glass-panel border-primary/20 hidden lg:block"
      />
    </div>
  );
}
