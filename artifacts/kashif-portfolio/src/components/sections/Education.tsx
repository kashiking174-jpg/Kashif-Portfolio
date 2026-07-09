import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { RevealText } from '@/components/effects/RevealText';

const education = [
  {
    degree: 'Google Digital Marketing Certification',
    institute: 'Google — Coursera',
    period: '2020',
    description:
      'Completed Google\'s professional certification covering search advertising, analytics, SEO, display, email, and social media marketing fundamentals.',
  },
  {
    degree: 'Meta Blueprint Certification',
    institute: 'Meta (Facebook)',
    period: '2021',
    description:
      'Certified in Facebook & Instagram advertising — covering campaign structure, audience targeting, ad creative, performance measurement, and optimization strategies.',
  },
  {
    degree: 'Intermediate (Pre-Engineering)',
    institute: 'Board of Intermediate & Secondary Education',
    period: '2015 — 2017',
    description:
      'Completed higher secondary education with a strong foundation in analytical and structured thinking.',
  },
];

export function Education() {
  return (
    <section id="education" className="py-28 md:py-36 relative overflow-hidden">
      <div className="bg-glow-blob w-[500px] h-[500px] bg-accent/10 bottom-0 right-0 translate-x-1/3" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 max-w-2xl"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            <RevealText>
              Education &amp; <span className="text-primary text-glow">Certifications</span>
            </RevealText>
          </h2>
          <p className="text-lg text-muted-foreground">
            The credentials and continued learning that back every campaign
            and marketing decision.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-panel glass-panel-hover rounded-2xl p-8 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-colors duration-500" />

              <div className="mb-6 inline-flex p-4 rounded-xl bg-background/50 text-primary border border-primary/20 shadow-[0_0_10px_rgba(0,240,255,0.1)]">
                <GraduationCap size={28} />
              </div>

              <span className="text-xs tracking-widest uppercase text-primary/80">
                {item.period}
              </span>
              <h3 className="text-xl font-serif font-bold text-foreground mt-2 mb-2">
                {item.degree}
              </h3>
              <div className="text-sm text-muted-foreground mb-4">
                {item.institute}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
