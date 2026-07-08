import { motion } from 'framer-motion';

const stats = [
  { value: '05+', label: 'Years Experience' },
  { value: '150+', label: 'Designs Delivered' },
  { value: '100%', label: 'Client Satisfaction' },
];

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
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
              {/* Abstract Representation of the Developer */}
              <div className="absolute inset-0 glass-panel rounded-3xl overflow-hidden border-primary/30 z-10 flex items-center justify-center bg-gradient-to-br from-background/80 to-background/20">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.15)_0%,transparent_70%)]" />
                <div className="grid grid-cols-3 gap-4 p-8 w-full h-full opacity-30">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0.2 }}
                      animate={{ opacity: [0.2, 0.8, 0.2] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: 'easeInOut',
                      }}
                      className="bg-primary rounded-md"
                    />
                  ))}
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center backdrop-blur-[2px]">
                   <span className="text-6xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-primary/50 text-glow">
                     KA.
                   </span>
                   <span className="mt-4 text-xs tracking-[0.3em] text-primary uppercase">Brand Identity</span>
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
                Designing the <span className="text-primary text-glow">Future</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                I am a passionate Graphic Designer specializing in branding, logo
                design, social media design, photo editing and video editing. I
                create modern, clean and professional visuals that help
                businesses grow.
              </p>
            </div>
            
            <p className="text-muted-foreground text-lg leading-relaxed">
              Based in Islamabad, Pakistan, I partner with brands and creators to
              turn ideas into striking visual identities. I believe great design
              is invisible in its complexity but unmistakable in how it makes
              people feel.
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
