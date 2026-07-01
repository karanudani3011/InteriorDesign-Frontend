import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Edit Studio name here
  // <!-- CLIENT CONTENT SWAP: Studio Name -->
  const studioName = "Lumine Interiors";

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 w-full z-[99] transition-all duration-500 ease-in-out border-b ${
          scrolled
            ? 'py-4 bg-brand-bg/85 backdrop-blur-md border-brand-charcoal/10'
            : 'py-8 bg-transparent border-transparent'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo / Brand Name */}
          <a
            href="#"
            className="font-serif text-2xl md:text-3xl font-semibold tracking-tight text-brand-charcoal hover:opacity-80 transition-opacity"
          >
            {studioName}
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex space-x-8 lg:space-x-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-xs uppercase tracking-[0.2em] text-brand-charcoal/80 hover:text-brand-terracotta transition-colors duration-300 font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-brand-charcoal hover:text-brand-terracotta transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Full-Screen Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[98] bg-brand-charcoal flex flex-col justify-between p-8 pt-32 md:hidden"
          >
            {/* Background noise texture */}
            <div className="noise-overlay" />

            <div className="flex flex-col space-y-6">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    className="font-serif text-4xl font-medium tracking-tight text-brand-bg hover:text-brand-terracotta transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Mobile Footer Info */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="border-t border-brand-bg/15 pt-8 text-brand-bg/50 font-sans text-sm"
            >
              <p className="font-semibold text-brand-bg mb-2">{studioName}</p>
              <p>info@lumineinteriors.com</p>
              <p>+1 (503) 555-0192</p>
              <div className="flex space-x-6 mt-4">
                <a href="#" className="hover:text-brand-terracotta transition-colors">Instagram</a>
                <a href="#" className="hover:text-brand-terracotta transition-colors">Pinterest</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
