import { motion } from 'framer-motion';
import { Share2, Target, Search, TrendingUp, FileText, Mail } from 'lucide-react';
import { RevealText } from '@/components/effects/RevealText';

const services = [
  {
    icon: <Share2 size={32} />,
    title: 'Social Media Marketing',
    description: 'Building engaged communities and consistent brand presence across Facebook, Instagram, TikTok, and LinkedIn — with strategies that convert followers into customers.',
  },
  {
    icon: <Target size={32} />,
    title: 'Facebook & Instagram Ads',
    description: 'Running targeted Meta ad campaigns that reach the right audience, generate quality leads, and deliver a strong return on every dollar spent.',
  },
  {
    icon: <Search size={32} />,
    title: 'Google Ads',
    description: 'Managing high-intent search and display campaigns on Google to capture demand at the right moment and drive measurable traffic and conversions.',
  },
  {
    icon: <TrendingUp size={32} />,
    title: 'Search Engine Optimization (SEO)',
    description: 'Improving organic search rankings through on-page optimization, keyword research, and content strategy that brings long-term, sustainable traffic.',
  },
  {
    icon: <FileText size={32} />,
    title: 'Content Marketing',
    description: 'Creating compelling content — blogs, captions, scripts, and graphics — that educates your audience, builds trust, and supports every stage of the funnel.',
  },
  {
    icon: <Mail size={32} />,
    title: 'Email Marketing',
    description: 'Designing and executing email campaigns and automations that nurture leads, re-engage customers, and drive repeat business with precision targeting.',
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
              Full-spectrum digital marketing services designed to grow your
              online presence, attract the right audience, and drive real results.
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
