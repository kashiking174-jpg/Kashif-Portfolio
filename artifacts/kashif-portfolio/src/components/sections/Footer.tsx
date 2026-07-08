import { Instagram, Mail, Phone } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-primary/20 bg-background py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 mask-image-linear-to-t" />
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex flex-col items-center md:items-start">
          <a href="#top" className="text-2xl font-serif font-bold text-foreground tracking-widest relative group inline-block mb-2">
            KASHIF<span className="text-primary">.</span>
          </a>
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Kashif Abbas. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a href="mailto:kashiking174@gmail.com" aria-label="Email" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-primary hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all">
            <Mail size={20} />
          </a>
          <a href="tel:+923030365544" aria-label="Phone" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-primary hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all">
            <Phone size={20} />
          </a>
          <a href="https://instagram.com/kashif.f1" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-primary hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all">
            <Instagram size={20} />
          </a>
        </div>

      </div>
    </footer>
  );
}
