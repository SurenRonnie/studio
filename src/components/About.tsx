import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-[#0C0C0C] relative overflow-hidden">
      {/* Decorative vertical text */}
      <div className="absolute top-0 right-10 h-full hidden lg:flex items-center">
        <span className="vertical-text text-white/5 text-[120px] font-serif font-black select-none pointer-events-none">
          SINCE 2012
        </span>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        <div className="w-full lg:w-1/2 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10"
          >
             <img
              src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?q=80&w=800&auto=format&fit=crop"
              alt="The Founder"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          {/* Accent Box */}
          <div className="absolute -bottom-10 -right-10 w-2/3 h-2/3 bg-gold/5 rounded-3xl -z-0 border border-gold/20 backdrop-blur-sm" />
        </div>

        <div className="w-full lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-subtitle !text-left">Behind the Lens</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              Crafting <span className="text-gold italic">Visual Poetry</span> for Your Soul
            </h2>
            <div className="space-y-6 text-ivory/60 leading-relaxed font-light">
              <p>
                Founded by Arjun Mehra, Zoom Plix was born from a desire to redefine visual storytelling. We believe every moment—be it a sacred wedding ritual or a high-octane concert—is a cinematic masterpiece waiting to be told.
              </p>
              <p>
                Our philosophy is simple: we capture the whispers, the tears, and the unscripted joy. From intimate traditional ceremonies to professional corporate events and vibrant birthday parties, our team brings a premium cinematic perspective to every frame.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-white/10 pt-12">
              <div>
                <span className="text-3xl font-serif text-gold block">12+</span>
                <span className="text-[10px] uppercase tracking-widest text-ivory/40">Years Experience</span>
              </div>
              <div>
                <span className="text-3xl font-serif text-gold block">500+</span>
                <span className="text-[10px] uppercase tracking-widest text-ivory/40">Love Stories</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
