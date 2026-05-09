import { motion } from 'motion/react';
import { Play } from 'lucide-react';

const reels = [
  { id: 1, img: "https://images.unsplash.com/photo-1594950157577-0ad201f81640?q=80&w=800&auto=format&fit=crop" },
  { id: 2, img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=800&auto=format&fit=crop" },
  { id: 3, img: "https://images.unsplash.com/photo-1549416878-b9ca35c26148?q=80&w=800&auto=format&fit=crop" },
  { id: 4, img: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop" },
  { id: 5, img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop" },
];

export default function ReelShowcase() {
  return (
    <section className="py-24 bg-premium-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <span className="section-subtitle !text-left">Cinematic Motion</span>
        <h2 className="section-title !text-left">Reel <span className="italic">Showcase</span></h2>
      </div>

      <div className="flex gap-6 px-6 md:px-12 animate-scroll">
        <motion.div 
          className="flex gap-6"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...reels, ...reels].map((reel, i) => (
            <div 
              key={i} 
              className="relative w-[280px] md:w-[320px] aspect-[9/16] rounded-2xl overflow-hidden group cursor-pointer flex-shrink-0"
            >
              <img
                src={reel.img}
                alt={`Reel ${reel.id}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border border-white/30 backdrop-blur-md flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-500">
                  <Play className="text-white fill-white ml-1" size={24} />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full border border-gold/50 p-0.5">
                  <div className="w-full h-full rounded-full bg-gold" />
                </div>
                <span className="text-xs font-semibold tracking-wider">Arjun Mehra</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
