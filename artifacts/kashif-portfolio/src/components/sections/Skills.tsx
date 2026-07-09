import { motion } from 'framer-motion';
import { RevealText } from '@/components/effects/RevealText';

const skills = [
  {
    category: 'Paid Advertising',
    items: ['Meta Ads Manager', 'Google Ads'],
  },
  {
    category: 'SEO & Analytics',
    items: ['Google Analytics', 'SEO', 'Social Media Marketing'],
  },
  {
    category: 'Content & Design',
    items: ['Content Strategy', 'Canva', 'Adobe Photoshop'],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-28 md:py-36 relative overflow-hidden">
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 mask-image-linear-to-b" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            <RevealText>
              Marketing <span className="text-primary text-glow">Toolkit</span>
            </RevealText>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A focused set of platforms, tools, and disciplines used to plan,
            execute, and measure high-performing digital marketing campaigns.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {skills.map((skillGroup, groupIdx) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: groupIdx * 0.1 }}
              className="glass-panel p-8 rounded-2xl relative overflow-hidden"
            >
              {/* Subtle line indicator */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/50 to-transparent" />
              
              <h3 className="text-2xl font-serif font-bold text-foreground mb-6 flex items-center gap-4">
                {skillGroup.category}
                <div className="h-[1px] flex-1 bg-primary/20" />
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((item, itemIdx) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + (itemIdx * 0.1) }}
                    className="px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-sm tracking-wider uppercase text-foreground hover:bg-primary/20 hover:border-primary/50 hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all cursor-default"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
