import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CategoryGrid from './components/CategoryGrid';
import ReelShowcase from './components/ReelShowcase';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import SmoothScroll from './components/SmoothScroll';
import Loader from './components/Loader';
import { motion } from 'motion/react';

export default function App() {
  return (
    <SmoothScroll>
      <div className="relative">
        <Loader />
        <Navbar />
        
        <main>
          <Hero />
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <About />
            <CategoryGrid />
            <ReelShowcase />
            <Testimonials />
            <Booking />
          </motion.div>
        </main>

        <footer className="py-12 px-6 md:px-12 bg-premium-black border-t border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h2 className="font-serif text-2xl tracking-tighter mb-2">
                ZOOM <span className="text-gold">PLIX</span>
              </h2>
              <p className="text-[10px] uppercase tracking-widest text-white/30">
                © 2026 Zoom Plix Studio. All Rights Reserved.
              </p>
            </div>
            
            <div className="flex gap-8 text-[10px] font-semibold tracking-widest uppercase">
              {['Instagram', 'Facebook', 'Vimeo', 'Pinterest'].map(social => (
                <a key={social} href="#" className="hover:text-gold transition-colors">{social}</a>
              ))}
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1">Based in Mumbai / Jaipur</p>
              <p className="text-gold font-light">Available for Destination Weddings</p>
            </div>
          </div>
        </footer>
      </div>
    </SmoothScroll>
  );
}
