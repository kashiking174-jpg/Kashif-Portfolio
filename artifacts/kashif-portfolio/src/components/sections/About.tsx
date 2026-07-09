import { motion } from 'framer-motion';
import { RevealText } from '@/components/effects/RevealText';

const stats = [
  { value: '03+', label: 'Years Experience' },
  { value: '50+', label: 'Campaigns Launched' },
  { value: '100%', label: 'Client Satisfaction' },
];

export function About() {
  return (
    <section id="about" className="py-28 md:py-36 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full"
          >
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
              {/* Profile Photo */}
              <div className="absolute inset-0 glass-panel rounded-3xl overflow-hidden border-primary/30 z-10 bg-gradient-to-br from-background/80 to-background/20">
                <img
                  src="/images/kashif-profile.jpeg"
                  alt="Kashif Abbas"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.15)_0%,transparent_70%)]" />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-background/90 to-transparent">
                  <span className="text-2xl font-serif font-bold text-white text-glow">
                    Kashif Abbas
                  </span>
                  <div className="mt-1 text-xs tracking-[0.3em] text-primary uppercase">Digital Marketing</div>
                </div>
              </div>
              {/* Decorative elements behind */}
              <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl -z-10" />
              <div className="absolute top-10 -right-10 w-32 h-32 bg-accent/20 rounded-full blur-xl -z-10" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
                <RevealText>
                  Growing Your Brand <span className="text-primary text-glow">Online</span>
                </RevealText>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                I am Kashif Abbas, a Digital Marketing Specialist based in
                Islamabad, Pakistan. I help brands increase their online presence,
                generate quality leads, and improve sales through strategic
                digital marketing campaigns.
              </p>
            </div>
            
            <p className="text-muted-foreground text-lg leading-relaxed">
              From paid advertising and SEO to content strategy and social media
              management, I deliver data-driven results that move the needle for
              businesses of all sizes.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-primary/20">
              {stats.map((stat, i) => (
                <div key={i} className="space-y-2">
                  <div className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-widest text-primary/80">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
