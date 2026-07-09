import { motion } from 'framer-motion';
import { ExternalLink, BarChart2 } from 'lucide-react';
import { RevealText } from '@/components/effects/RevealText';

const projects = [
  {
    title: 'Facebook Ads Campaign',
    category: 'Paid Social / Performance',
    description: 'A results-driven Facebook ad campaign for an e-commerce brand — targeting, creative, and funnel strategy combined to significantly reduce cost-per-lead and increase ROAS.',
    image: '/images/project-watch.jpg',
    tech: ['Meta Ads Manager', 'Audience Targeting', 'A/B Testing'],
    links: { live: '#' }
  },
  {
    title: 'Instagram Growth Strategy',
    category: 'Social Media Marketing',
    description: 'A full Instagram growth strategy including content calendar, caption writing, hashtag research, and engagement tactics that doubled follower count in 90 days.',
    image: '/images/project-restaurant.jpg',
    tech: ['Content Strategy', 'Instagram', 'Analytics'],
    links: { live: '#' }
  },
  {
    title: 'Google Ads Campaign',
    category: 'PPC / Search Advertising',
    description: 'A high-converting Google Search campaign built around high-intent keywords, compelling ad copy, and landing page alignment — delivering measurable traffic and lead growth.',
    image: '/images/project-social.jpg',
    tech: ['Google Ads', 'Keyword Research', 'Conversion Tracking'],
    links: { live: '#' }
  },
  {
    title: 'SEO Optimization Project',
    category: 'Search Engine Optimization',
    description: 'A comprehensive SEO audit and implementation — on-page optimization, technical fixes, backlink strategy, and content improvements that lifted organic rankings over three months.',
    image: '/images/project-logo.jpg',
    tech: ['On-Page SEO', 'Google Analytics', 'Content Optimization'],
    links: { live: '#' }
  },
  {
    title: 'Content Marketing Campaign',
    category: 'Content Strategy',
    description: 'A multi-channel content marketing campaign — blog posts, social captions, and email sequences — designed to educate the audience and generate qualified inbound leads.',
    image: '/images/project-stationery.jpg',
    tech: ['Content Strategy', 'Email Marketing', 'Canva'],
    links: { live: '#' }
  },
  {
    title: 'Social Media Branding Campaign',
    category: 'Brand & Social Media',
    description: 'A cohesive social media branding overhaul — new visual identity, branded templates, and a consistent posting strategy that strengthened brand recognition across platforms.',
    image: '/images/project-poster.jpg',
    tech: ['Canva', 'Adobe Photoshop', 'Social Media Marketing'],
    links: { live: '#' }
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
            A showcase of digital marketing campaigns, ad strategies, and
            growth projects delivered for clients across industries.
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
                      href={project.links.live}
                      className="text-foreground hover:text-primary transition-colors flex items-center gap-2"
                      aria-label="View Campaign Details"
                    >
                      <BarChart2 size={24} />
                    </a>
                    <a 
                      href={project.links.live}
                      className="text-foreground hover:text-primary transition-colors flex items-center gap-2"
                      aria-label="View Live Results"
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
