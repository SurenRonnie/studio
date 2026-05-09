import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/src/lib/utils';
import { X, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';

// Mock data for each category's gallery
const categoryGalleries: Record<string, string[]> = {
  'Wedding': [
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800',
    'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=800',
    'https://images.unsplash.com/photo-1519225495810-751783d9cfd7?q=80&w=800',
    'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=800',
    'https://images.unsplash.com/photo-1522673607200-1c7483f2122d?q=80&w=800',
  ],
  'Concerts & Parties': [
    'https://images.unsplash.com/photo-1459749411177-042180ce673c?q=80&w=800',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800',
    'https://images.unsplash.com/photo-1514525253361-bee8a19740c1?q=80&w=800',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800',
    'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800',
  ],
  'Corporate & Office': [
    'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800',
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800',
    'https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=800',
    'https://images.unsplash.com/photo-1528605248644-14dd04cb11c1?q=80&w=800',
    'https://images.unsplash.com/photo-1475721027187-400117f764f5?q=80&w=800',
  ],
  'Temple & Traditional': [
    'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=800',
    'https://images.unsplash.com/photo-1604135398989-ec1641777b73?q=80&w=800',
    'https://images.unsplash.com/photo-1621244249243-436b79b5eea8?q=80&w=800',
    'https://images.unsplash.com/photo-1616036740257-9449ea1f6605?q=80&w=800',
    'https://images.unsplash.com/photo-1601002340291-72927e466ba0?q=80&w=800',
  ],
  'Academia & Sports': [
    'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800',
    'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=800',
    'https://images.unsplash.com/photo-1511629091441-ee46146481b6?q=80&w=800',
    'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800',
  ],
  'Maternity & Family': [
    'https://images.unsplash.com/photo-1561571501-382a871f391b?q=80&w=800',
    'https://images.unsplash.com/photo-1544126592-807daa2b565b?q=80&w=800',
    'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800',
    'https://images.unsplash.com/photo-1504439903708-1771c039f3ef?q=80&w=800',
  ],
};

const categories = [
  {
    title: 'Wedding',
    subtitle: 'Eternal Traditions',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
    size: 'col-span-2 row-span-2'
  },
  {
    title: 'Concerts & Parties',
    subtitle: 'Vibrant Energy',
    image: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?q=80&w=800&auto=format&fit=crop',
    size: 'col-span-1 row-span-1'
  },
  {
    title: 'Temple & Traditional',
    subtitle: 'Sacred Rituals',
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=800&auto=format&fit=crop',
    size: 'col-span-1 row-span-1'
  },
  {
    title: 'Corporate & Office',
    subtitle: 'Professional Excellence',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop',
    size: 'col-span-1 row-span-2'
  },
  {
    title: 'Academia & Sports',
    subtitle: 'Youth & Achievement',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop',
    size: 'col-span-1 row-span-1'
  },
  {
    title: 'Maternity & Family',
    subtitle: 'Pure Emotions',
    image: 'https://images.unsplash.com/photo-1561571501-382a871f391b?q=80&w=800&auto=format&fit=crop',
    size: 'col-span-1 row-span-1'
  },
];

export default function CategoryGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <>
      <section id="gallery" className="py-24 px-6 md:px-12 bg-premium-black">
        <div className="max-w-7xl mx-auto">
          <span className="section-subtitle">Exquisite Categories</span>
          <h2 className="section-title">Our <span className="italic">Artistry</span></h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 h-auto md:min-h-[120vh]">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                onClick={() => setSelectedCategory(cat.title)}
                className={cn(
                  "group relative overflow-hidden rounded-3xl cursor-pointer shadow-2xl",
                  cat.size
                )}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-premium-black/90 via-premium-black/20 to-transparent z-10 transition-opacity duration-500 group-hover:opacity-80" />
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-8 left-8 z-20">
                  <span className="text-gold text-[10px] uppercase tracking-[0.3em] font-semibold mb-2 block transform opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    {cat.subtitle}
                  </span>
                  <div className="flex items-center gap-4">
                    <h3 className="text-2xl md:text-3xl font-serif">{cat.title}</h3>
                    <motion.span 
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    >
                      <ArrowRight className="text-gold" size={20} />
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedCategory && (
          <GalleryOverlay 
            category={selectedCategory} 
            images={categoryGalleries[selectedCategory] || []} 
            onClose={() => setSelectedCategory(null)} 
          />
        )}
      </AnimatePresence>
    </>
  );
}

// Sub-component for the 3D Premium Gallery Overlay
function GalleryOverlay({ category, images, onClose }: { category: string, images: string[], onClose: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when overlay is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // 3D Tilt and Inner Parallax Effect
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const cards = containerRef.current.querySelectorAll('.gallery-card');
    const { clientX, clientY } = e;
    
    cards.forEach((card: any) => {
      const rect = card.getBoundingClientRect();
      const x = clientX - rect.left - rect.width / 2;
      const y = clientY - rect.top - rect.height / 2;
      
      // Tilt the card
      gsap.to(card, {
        rotateY: x * 0.04,
        rotateX: -y * 0.04,
        duration: 0.6,
        ease: 'power2.out',
      });

      // Parallax the image inside (opposite direction)
      const img = card.querySelector('img');
      if (img) {
        gsap.to(img, {
          x: -x * 0.02,
          y: -y * 0.02,
          scale: 1.1,
          duration: 0.8,
          ease: 'power2.out',
        });
      }
    });
  };

  return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed inset-0 z-[100] bg-premium-black/95 backdrop-blur-2xl flex flex-col overflow-y-auto"
        data-lenis-prevent
      >
        {/* Header */}
        <div className="sticky top-0 z-[110] px-8 py-6 flex items-center justify-between bg-premium-black/50 backdrop-blur-md">
          <motion.h2 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="text-ivory font-serif text-3xl md:text-5xl"
          >
            {category} <span className="text-gold/50 italic">Collection</span>
          </motion.h2>
          <button 
            onClick={onClose}
            className="luxury-button-outline !px-4 !py-4 pointer-events-auto rounded-full bg-premium-black hover:bg-gold transition-colors"
          >
            <X size={24} className="text-white" />
          </button>
        </div>

        {/* Gallery Content */}
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="flex-1 w-full max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 [perspective:2000px]"
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 100, rotateX: -20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ 
                duration: 1, 
                delay: i * 0.1, 
                ease: [0.16, 1, 0.3, 1] 
              }}
              className="gallery-card relative aspect-[3/4] rounded-3xl overflow-hidden group shadow-2xl [transform-style:preserve-3d]"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              <img
                src={img}
                alt={`${category} ${i}`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-10 left-10 z-20 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <span className="text-gold text-[10px] uppercase tracking-widest font-bold">Zoom Plix Studio</span>
                <p className="text-ivory text-sm font-light mt-1">Eternal Tale #{i + 1}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Hint */}
        <div className="pb-12 text-center">
          <p className="text-white/20 text-[10px] uppercase tracking-[0.5em]">Scroll to Explore more</p>
        </div>
      </motion.div>
  );
}
