import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, TrendingUp, Target, BarChart2, Download } from 'lucide-react';
import { RevealText } from '@/components/effects/RevealText';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const blobOneY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const blobTwoY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background Elements */}
      <motion.div style={{ y: gridY }} className="absolute inset-0 bg-grid-pattern opacity-40" />
      <motion.div style={{ y: blobOneY }} className="bg-glow-blob w-[500px] h-[500px] bg-primary/20 top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2" />
      <motion.div style={{ y: blobTwoY }} className="bg-glow-blob w-[600px] h-[600px] bg-accent/10 bottom-0 right-0 translate-x-1/3 translate-y-1/3" />

      <motion.div style={{ opacity: contentOpacity }} className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative w-32 h-32 md:w-40 md:h-40 mb-8"
        >
          <div className="absolute -inset-2 rounded-full bg-primary/30 blur-xl" />
          <div className="relative w-full h-full rounded-full overflow-hidden glass-panel border-2 border-primary/40 shadow-[0_0_30px_rgba(0,240,255,0.35)]">
            <img
              src="/images/kashif-profile.jpeg"
              alt="Kashif Abbas"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm font-medium tracking-widest uppercase text-primary">
            Available For Projects
          </span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground leading-tight mb-6">
          <RevealText delay={0.3}>
            Growing Businesses
          </RevealText>
          <RevealText delay={0.45}>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-glow">
              Through Digital Marketing
            </span>
          </RevealText>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-base md:text-lg text-primary/90 max-w-2xl mb-6 font-medium tracking-wide uppercase"
        >
          Digital Marketing Specialist &middot; Performance Marketing &middot; Social Media
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12 font-light"
        >
          I help businesses grow online with social media marketing, Facebook &amp; Instagram ads,
          content strategy, branding, SEO, and performance marketing.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 items-center"
        >
          <a
            href="#portfolio"
            className="btn-glow-hover px-8 py-4 bg-primary text-background font-bold uppercase tracking-widest rounded shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_40px_rgba(0,240,255,0.6)] hover:bg-white transition-all duration-300"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="btn-glow-hover px-8 py-4 glass-panel text-foreground font-bold uppercase tracking-widest rounded hover:bg-primary/10 transition-all duration-300"
          >
            Initiate Contact
          </a>
          <a
            href="/cv/kashif-abbas-cv.pdf"
            download
            className="btn-glow-hover px-8 py-4 glass-panel text-primary font-bold uppercase tracking-widest rounded border border-primary/40 hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(0,240,255,0.25)] transition-all duration-300 flex items-center gap-3"
          >
            <Download size={18} />
            Download CV
          </a>
        </motion.div>

        {/* Floating elements representing digital marketing */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-[10%] hidden lg:flex w-16 h-16 glass-panel rounded-2xl items-center justify-center text-primary border-primary/30"
        >
          <TrendingUp size={24} />
        </motion.div>
        
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-1/3 right-[10%] hidden lg:flex w-20 h-20 glass-panel rounded-2xl items-center justify-center text-accent border-accent/30"
        >
          <Target size={32} />
        </motion.div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute top-1/3 right-[20%] hidden lg:flex w-12 h-12 glass-panel rounded-xl items-center justify-center text-primary/70 border-primary/20"
        >
          <BarChart2 size={20} />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-muted-foreground">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-primary"
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
