import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Instagram, Send } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { RevealText } from '@/components/effects/RevealText';

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      const form = e.target as HTMLFormElement;
      form.reset();
      
      toast({
        title: "Message Sent Successfully",
        description: "Your message has been received. I will get back to you with a strategy shortly.",
        className: "glass-panel border-primary text-foreground",
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-28 md:py-36 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      <div className="bg-glow-blob w-[500px] h-[500px] bg-primary/10 bottom-0 left-0" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12 space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
                <RevealText>
                  Let&apos;s <span className="text-primary text-glow">Grow Together</span>
                </RevealText>
              </h2>
              <p className="text-lg text-muted-foreground">
                Currently open to new digital marketing projects, campaigns,
                and collaborations. Whether you want to grow on social media,
                launch ads, or improve your SEO — let&apos;s talk.
              </p>
            </div>

            <div className="space-y-6 pt-8 border-t border-primary/20">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full glass-panel flex items-center justify-center text-primary group-hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-sm tracking-widest uppercase text-muted-foreground mb-1">Email</h4>
                  <a href="mailto:kashiking174@gmail.com" className="text-lg text-foreground hover:text-primary transition-colors">
                    kashiking174@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full glass-panel flex items-center justify-center text-primary group-hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-sm tracking-widest uppercase text-muted-foreground mb-1">Phone</h4>
                  <a href="tel:+923030365544" className="text-lg text-foreground hover:text-primary transition-colors">
                    +92 303 0365544
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full glass-panel flex items-center justify-center text-primary group-hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all">
                  <Instagram size={24} />
                </div>
                <div>
                  <h4 className="text-sm tracking-widest uppercase text-muted-foreground mb-1">Instagram</h4>
                  <a href="https://instagram.com/kashif.f1" target="_blank" rel="noopener noreferrer" className="text-lg text-foreground hover:text-primary transition-colors">
                    @kashif.f1
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full glass-panel flex items-center justify-center text-primary group-hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-sm tracking-widest uppercase text-muted-foreground mb-1">Location</h4>
                  <span className="text-lg text-foreground">
                    Islamabad, Pakistan
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <div className="glass-panel p-8 md:p-12 rounded-3xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm tracking-widest uppercase text-muted-foreground block">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      className="w-full bg-background/50 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-foreground/50"
                      placeholder="Your Name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm tracking-widest uppercase text-muted-foreground block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full bg-background/50 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-foreground/50"
                      placeholder="you@domain.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm tracking-widest uppercase text-muted-foreground block">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    required
                    className="w-full bg-background/50 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-foreground/50"
                    placeholder="e.g. Facebook Ads Inquiry"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm tracking-widest uppercase text-muted-foreground block">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    className="w-full bg-background/50 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none placeholder:text-muted-foreground/50"
                    placeholder="Tell me about your business and marketing goals..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-primary text-background font-bold uppercase tracking-widest rounded shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] hover:bg-white transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
