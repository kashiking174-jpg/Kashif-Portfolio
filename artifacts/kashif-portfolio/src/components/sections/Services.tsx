import { motion } from 'framer-motion';
import { Palette, PenTool, Sparkles, Share2, ImageIcon, Video } from 'lucide-react';
import { RevealText } from '@/components/effects/RevealText';

const services = [
  {
    icon: <Palette size={32} />,
    title: 'Graphic Design',
    description: 'Crafting modern, clean visuals across print and digital media that communicate a brand\'s message with clarity and impact.',
  },
  {
    icon: <PenTool size={32} />,
    title: 'Logo Design',
    description: 'Designing distinctive, memorable logos that capture the essence of a brand and stand out across every touchpoint.',
  },
  {
    icon: <Sparkles size={32} />,
    title: 'Brand Identity',
    description: 'Building cohesive visual identity systems — color, typography, and imagery — that give a business a consistent, professional presence.',
  },
  {
    icon: <Share2 size={32} />,
    title: 'Social Media Design',
    description: 'Creating scroll-stopping social content and templates that keep a brand\'s feed sharp, consistent, and on-message.',
  },
  {
    icon: <ImageIcon size={32} />,
    title: 'Photo Editing',
    description: 'Retouching and enhancing photography with precise color grading and detail work to produce polished, professional imagery.',
  },
  {
    icon: <Video size={32} />,
    title: 'Video Editing',
    description: 'Editing and assembling engaging video content — cuts, transitions, color, and pacing — tailored for social and marketing use.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function Services() {
  return (
    <section id="services" className="py-28 md:py-36 relative">
      <div className="bg-glow-blob w-[800px] h-[800px] bg-primary/5 top-0 left-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
              <RevealText>
                Core <span className="text-primary text-glow">Capabilities</span>
              </RevealText>
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive design solutions crafted with precision. 
              Delivering polished visuals from first concept to final export.
            </p>
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-panel glass-panel-hover rounded-2xl p-8 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-colors duration-500" />
              
              <div className="mb-6 inline-flex p-4 rounded-xl bg-background/50 text-primary border border-primary/20 shadow-[0_0_10px_rgba(0,240,255,0.1)] group-hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-serif font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
