import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

// <!-- CLIENT CONTENT SWAP: Studio Name & Footer Details -->
const footerData = {
  studioName: "Lumine Interiors",
  tagline: "Architecture meets warmth.",
  year: new Date().getFullYear(),
  navLinks: [
    { name: 'Projects', href: '#projects' },
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ],
  socials: [
    { name: 'Instagram', href: '#' },
    { name: 'Pinterest', href: '#' },
    { name: 'LinkedIn', href: '#' },
  ],
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-bg border-t border-brand-charcoal/8 px-6 md:px-12 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-brand-charcoal/8">
          {/* Brand */}
          <div>
            <a
              href="#"
              className="font-serif text-2xl font-semibold text-brand-charcoal tracking-tight"
            >
              {footerData.studioName}
            </a>
            <p className="font-sans text-xs text-brand-charcoal/50 mt-2 italic">
              {footerData.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] font-sans font-semibold text-brand-charcoal/40 mb-4">
              Navigate
            </p>
            <ul className="space-y-2">
              {footerData.navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-brand-charcoal/70 hover:text-brand-terracotta transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] font-sans font-semibold text-brand-charcoal/40 mb-4">
              Connect
            </p>
            <ul className="space-y-2">
              {footerData.socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    className="font-sans text-sm text-brand-charcoal/70 hover:text-brand-terracotta transition-colors duration-300"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="font-sans text-xs text-brand-charcoal/40 select-none">
            © {footerData.year} {footerData.studioName}. All rights reserved.
          </p>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-sans font-semibold text-brand-charcoal/60 hover:text-brand-terracotta transition-colors duration-300"
          >
            <span>Back to Top</span>
            <div className="w-8 h-8 border border-brand-charcoal/20 group-hover:border-brand-terracotta flex items-center justify-center transition-colors duration-300">
              <ArrowUp size={14} className="group-hover:text-brand-terracotta transition-colors" />
            </div>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
