import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { RevealText } from '@/components/effects/RevealText';

const projects = [
  {
    title: 'Luxury Watch Branding',
    category: 'Branding / Logo Design',
    description: 'A premium brand identity for a luxury watch label — elegant logo, refined color palette, and packaging designed to feel timeless.',
    image: '/images/project-watch.jpg',
    tech: ['Illustrator', 'Photoshop', 'Brand Identity'],
    links: { live: '#', github: '#' }
  },
  {
    title: 'Restaurant Branding',
    category: 'Branding / Menu Design',
    description: 'A complete branding package for a modern restaurant, including logo, signage, and menu design with a bold, appetizing visual style.',
    image: '/images/project-restaurant.jpg',
    tech: ['Illustrator', 'Photoshop', 'Brand Identity'],
    links: { live: '#', github: '#' }
  },
  {
    title: 'Social Media Campaign',
    category: 'Social Media Design',
    description: 'A cohesive social media design campaign with a sleek, on-brand aesthetic built to grow engagement across every platform.',
    image: '/images/project-social.jpg',
    tech: ['Canva', 'Photoshop', 'Social Media Design'],
    links: { live: '#', github: '#' }
  },
  {
    title: 'Premium Logo Collection',
    category: 'Logo Design',
    description: 'A curated collection of premium logo marks — clean geometry, versatile compositions, and adaptable identities for every brand.',
    image: '/images/project-logo.jpg',
    tech: ['Illustrator', 'Logo Design', 'Brand Identity'],
    links: { live: '#', github: '#' }
  },
  {
    title: 'Business Card & Stationery',
    category: 'Print Design',
    description: 'A refined business card and stationery suite — letterhead, envelopes, and cards designed for a polished, professional presence.',
    image: '/images/project-stationery.jpg',
    tech: ['Illustrator', 'Photoshop', 'Print Design'],
    links: { live: '#', github: '#' }
  },
  {
    title: 'Creative Poster Design',
    category: 'Poster / Event Design',
    description: 'A striking poster design for a creative event, using bold typography and vivid color to command attention at every scale.',
    image: '/images/project-poster.jpg',
    tech: ['Photoshop', 'Illustrator', 'Poster Design'],
    links: { live: '#', github: '#' }
  }
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-28 md:py-36 relative">
      <div className="bg-glow-blob w-[600px] h-[600px] bg-accent/10 right-0 top-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            <RevealText>
              Selected <span className="text-primary text-glow">Works</span>
            </RevealText>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A showcase of branding projects, social media campaigns, and 
            visual identity work crafted for clients across industries.
          </p>
        </motion.div>

        <div className="space-y-32">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={project.title} 
                className={`flex flex-col lg:flex-row gap-12 items-center ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Image Side */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-3/5"
                >
                  <div className="glass-panel p-2 rounded-2xl overflow-hidden group">
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-muted">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
                    </div>
                  </div>
                </motion.div>

                {/* Content Side */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-full lg:w-2/5 space-y-6"
                >
                  <div className="space-y-2">
                    <span className="text-primary text-sm tracking-widest uppercase font-medium">
                      {project.category}
                    </span>
                    <h3 className="text-3xl font-serif font-bold text-foreground">
                      {project.title}
                    </h3>
                  </div>

                  <div className="glass-panel p-6 rounded-xl -mx-6 lg:mx-0 lg:w-[110%] relative z-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {project.tech.map(tech => (
                      <span key={tech} className="text-sm text-foreground/80 font-mono tracking-tight bg-background/50 px-3 py-1 rounded border border-white/10">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 pt-4">
                    <a 
                      href={project.links.github}
                      className="text-foreground hover:text-primary transition-colors flex items-center gap-2"
                      aria-label="View Source Code"
                    >
                      <Github size={24} />
                    </a>
                    <a 
                      href={project.links.live}
                      className="text-foreground hover:text-primary transition-colors flex items-center gap-2"
                      aria-label="View Live Site"
                    >
                      <ExternalLink size={24} />
                    </a>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
