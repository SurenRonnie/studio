import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on Scroll for multiple layers
      gsap.to(bgRef.current, {
        yPercent: 20,
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });

      gsap.to(contentRef.current, {
        yPercent: -30,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });

      // Mouse Parallax Interaction (3D Tilt)
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 2; // -1 to 1
        const yPos = (clientY / window.innerHeight - 0.5) * 2; // -1 to 1

        // Background moves slightly with mouse
        gsap.to(bgRef.current, {
          x: xPos * 15,
          y: yPos * 15,
          duration: 1.2,
          ease: "power2.out"
        });

        // Content tilts in 3D
        gsap.to(contentRef.current, {
          rotateY: xPos * 8, // 8 degree max tilt
          rotateX: yPos * -8,
          x: xPos * -20,
          y: yPos * -20,
          duration: 1.2,
          ease: "power2.out"
        });

        // Particles move faster for depth effect
        gsap.to(particlesRef.current, {
          x: xPos * 40,
          y: yPos * 40,
          duration: 1.5,
          ease: "power2.out"
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen w-full overflow-hidden flex items-center justify-center [perspective:1500px]"
    >
      {/* Background Layer (Far) */}
      <div ref={bgRef} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-premium-black/40 via-transparent to-premium-black z-10" />
        <img
          src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1920&auto=format&fit=crop"
          alt="Cinematic Wedding"
          className="w-full h-full object-cover scale-125"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Particles Layer (Middle) */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none z-10 opacity-40">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + '%', 
              y: Math.random() * 100 + '%',
              opacity: 0 
            }}
            animate={{ 
              y: [null, '-20%'],
              opacity: [0, 0.7, 0],
            }}
            transition={{ 
              duration: 6 + Math.random() * 10, 
              repeat: Infinity, 
              ease: 'linear',
              delay: Math.random() * 5
            }}
            className="absolute w-1 h-1 bg-gold rounded-full blur-[1px]"
          />
        ))}
      </div>

      {/* Hero Content Layer (Near + 3D Tilt) */}
      <div 
        ref={contentRef} 
        className="relative z-20 text-center px-6 max-w-5xl mx-auto [transform-style:preserve-3d]"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="[transform:translateZ(50px)]"
        >
          <span className="text-gold uppercase tracking-[0.5em] text-[10px] md:text-sm font-semibold mb-6 block drop-shadow-2xl">
            Preserving Your Eternal Legacy
          </span>
          <h1 className="text-5xl md:text-[8vw] font-serif leading-[0.9] mb-8 tracking-tighter drop-shadow-2xl [transform:translateZ(80px)]">
            Capturing every <br />
            <span className="italic text-gold font-light inline-block">Vibrant</span> Moment
          </h1>
          <p className="text-ivory/70 text-xs md:text-lg max-w-xl mx-auto font-light leading-relaxed mb-10 tracking-wide [transform:translateZ(40px)]">
            Premium cinematic visual studio for weddings, high-energy concerts, corporate excellence, and life's most precious celebrations.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 [transform:translateZ(60px)]">
            <motion.a
              href="tel:+919876543210"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="luxury-button min-w-[220px]"
            >
              Book Now
            </motion.a>
            <motion.button
              onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="luxury-button-outline min-w-[220px]"
            >
              Explore Portfolio
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4 opacity-40"
      >
        <span className="text-[10px] uppercase tracking-[0.4em]">Scroll</span>
        <span className="h-16 w-px bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
}
