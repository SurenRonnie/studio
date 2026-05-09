import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const reviews = [
  {
    name: "Sanya & Rohan",
    text: "Arjun and his team didn't just take photos; they captured the soul of our wedding. Every time we look at the album, we relive the emotions.",
    role: "Wedding Client"
  },
  {
    name: "Ananya Kapoor",
    text: "The most professional and creative team I've worked with. Their cinematic vision is truly unmatched in the industry.",
    role: "Fashion Model"
  },
  {
    name: "Vikas Malhotra",
    text: "The maternity shoot was so comfortable and the results were ethereal. They have a gift for making even the simplest moments look grand.",
    role: "Family Session"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <span className="section-subtitle">Heartfelt Words</span>
        <h2 className="section-title">Client <span className="italic">Experiences</span></h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((site, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-gold/30 transition-all duration-500 group"
            >
              <Quote className="text-gold w-10 h-10 mb-6 opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
              <p className="text-xl font-serif text-ivory/80 leading-relaxed mb-8">
                "{site.text}"
              </p>
              <div>
                <h4 className="font-semibold tracking-wide">{site.name}</h4>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">{site.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
