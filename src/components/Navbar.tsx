import { motion, AnimatePresence } from 'motion/react';
import { Camera, Menu, Phone, X, Instagram, Facebook, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-4 md:px-12',
          isScrolled ? 'glass-nav py-3' : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Camera className="text-gold w-6 h-6 transition-transform duration-500 group-hover:rotate-12" />
            <span className="font-serif text-2xl tracking-tighter font-medium">
              ZOOM <span className="text-gold">PLIX</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-[0.2em] uppercase">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-gold transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <motion.a
              href="tel:+919876543210"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:flex items-center gap-2 luxury-button py-2 px-6 text-xs uppercase"
            >
              <Phone size={14} />
              Book Now
            </motion.a>
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="md:hidden text-ivory p-2"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Premium Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-premium-black/98 backdrop-blur-2xl flex flex-col [perspective:1000px]"
          >
            {/* Menu Header */}
            <div className="flex items-center justify-between px-8 py-6">
               <div className="flex items-center gap-2 group cursor-pointer">
                <Camera className="text-gold w-6 h-6" />
                <span className="font-serif text-2xl tracking-tighter font-medium">
                  ZOOM <span className="text-gold">PLIX</span>
                </span>
              </div>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="luxury-button-outline !px-4 !py-4 rounded-full"
              >
                <X size={24} className="text-white" />
              </button>
            </div>

            {/* Menu Links with 3D Staggered Animation */}
            <div className="flex-1 flex flex-col justify-center px-12 space-y-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -50, rotateY: -30, translateZ: -100 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0, translateZ: 0 }}
                  transition={{ delay: 0.1 * i, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a 
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="group"
                  >
                    <span className="text-[10px] text-gold uppercase tracking-[0.5em] mb-2 block opacity-0 group-hover:opacity-100 transition-opacity">Explore</span>
                    <h2 className="text-5xl font-serif text-ivory group-hover:text-gold group-hover:translate-x-4 transition-all duration-500 italic md:not-italic">
                      {link.name}
                    </h2>
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Menu Footer */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="p-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8"
            >
              <div className="flex gap-8">
                <Instagram className="text-white/40 hover:text-gold cursor-pointer transition-colors" size={20} />
                <Facebook className="text-white/40 hover:text-gold cursor-pointer transition-colors" size={20} />
                <Mail className="text-white/40 hover:text-gold cursor-pointer transition-colors" size={20} />
              </div>
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-widest text-white/30 mb-2">Available Worldwide</p>
                <a href="tel:+919876543210" className="text-gold font-light tracking-wider">+91 98765 43210</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
