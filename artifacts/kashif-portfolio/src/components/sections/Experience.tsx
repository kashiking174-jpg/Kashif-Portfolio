import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { RevealText } from '@/components/effects/RevealText';

const experience = [
  {
    role: 'Freelance Digital Marketing Specialist',
    org: 'Self-Employed',
    period: '2021 — Present',
    description:
      'Managing end-to-end digital marketing for clients across Pakistan and internationally — Facebook & Instagram Ads, Google Ads, SEO, content strategy, and social media management across various industries.',
  },
  {
    role: 'Social Media Manager',
    org: 'Digital Marketing Agency',
    period: '2019 — 2021',
    description:
      'Led social media strategy and paid advertising campaigns for a portfolio of local and regional brands, growing organic reach and improving ad performance through data-driven optimizations.',
  },
  {
    role: 'Marketing Assistant',
    org: 'Marketing Firm',
    period: '2018 — 2019',
    description:
      'Assisted senior marketers with content creation, campaign reporting, audience research, and scheduling across social media platforms for multiple client accounts.',
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-28 md:py-36 relative overflow-hidden">
      <div className="bg-glow-blob w-[600px] h-[600px] bg-primary/10 top-0 left-0 -translate-x-1/2" />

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
              Work <span className="text-primary text-glow">Experience</span>
            </RevealText>
          </h2>
          <p className="text-lg text-muted-foreground">
            A track record of delivering measurable digital marketing results
            that help brands grow their online presence and revenue.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-8 relative">
          <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent hidden md:block" />

          {experience.map((item, index) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative md:pl-16 glass-panel rounded-2xl p-8"
            >
              <div className="absolute -left-0.5 top-8 hidden md:flex w-12 h-12 rounded-full glass-panel items-center justify-center text-primary border-primary/40 shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                <Briefcase size={20} />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <h3 className="text-xl font-serif font-bold text-foreground">
                  {item.role}
                </h3>
                <span className="text-xs tracking-widest uppercase text-primary/80">
                  {item.period}
                </span>
              </div>
              <div className="text-sm text-primary mb-4 uppercase tracking-wider">
                {item.org}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
