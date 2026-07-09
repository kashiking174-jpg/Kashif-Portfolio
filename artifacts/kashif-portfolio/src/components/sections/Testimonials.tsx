import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { RevealText } from '@/components/effects/RevealText';

const testimonials = [
  {
    name: 'Ahmed Raza',
    role: 'CEO, Nexus Retail',
    quote:
      'Kashif ran our Facebook ad campaigns and cut our cost-per-lead in half within the first month. The targeting and creative strategy were exactly what our business needed.',
    initials: 'AR',
  },
  {
    name: 'Sara Khan',
    role: 'Marketing Director, Bistro House',
    quote:
      'Our Instagram following grew by over 3,000 in 90 days and engagement went through the roof. Kashif\'s content strategy and consistency made all the difference.',
    initials: 'SK',
  },
  {
    name: 'Bilal Ahmed',
    role: 'Founder, Vertex Solutions',
    quote:
      'The SEO work Kashif did for our website brought us to the first page of Google for our key terms. We\'re now getting consistent organic leads every week.',
    initials: 'BA',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-28 md:py-36 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            <RevealText>
              Client <span className="text-primary text-glow">Testimonials</span>
            </RevealText>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            What clients say after working together on their digital marketing
            campaigns and growth strategies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-panel rounded-2xl p-8 relative flex flex-col"
            >
              <Quote className="text-primary/40 mb-4" size={32} />
              <p className="text-muted-foreground leading-relaxed flex-1 mb-6">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-primary/20">
                <Avatar className="w-11 h-11 border border-primary/30">
                  <AvatarFallback className="bg-primary/10 text-primary font-serif font-bold">
                    {item.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-foreground font-semibold">
                    {item.name}
                  </div>
                  <div className="text-xs text-primary/80 uppercase tracking-wider">
                    {item.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
