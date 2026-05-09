import { motion } from 'motion/react';
import { Send, MessageSquare, Phone, Mail, MapPin } from 'lucide-react';

export default function Booking() {
  const contactInfo = [
    { icon: <Phone size={20} />, label: "Call Us", value: "+91 98765 43210", link: "tel:+919876543210" },
    { icon: <MessageSquare size={20} />, label: "WhatsApp", value: "+91 98765 43210", link: "https://wa.me/919876543210" },
    { icon: <Mail size={20} />, label: "Email", value: "hello@zoomplix.com", link: "mailto:hello@zoomplix.com" },
    { icon: <MapPin size={20} />, label: "Studio", value: "123, Luxury Plaza, Mumbai, India", link: "#" },
  ];

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-premium-black relative overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-bronze/10 blur-[100px] rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="section-subtitle">Reserve Your Date</span>
          <h2 className="section-title">Begin Your <span className="italic">Legacy</span></h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Details List */}
          <div className="lg:col-span-1 space-y-8">
            <h3 className="text-2xl font-serif text-ivory mb-6">Contact Information</h3>
            <div className="space-y-6">
              {contactInfo.map((item, i) => (
                <motion.a
                  key={i}
                  href={item.link}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-6 group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">{item.label}</p>
                    <p className="text-ivory font-light group-hover:text-gold transition-colors">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
            
            <div className="pt-8 border-t border-white/10">
              <p className="text-ivory/40 text-sm italic">"Photography is the only language that can be understood anywhere in the world."</p>
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white/5 border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-xl text-left"
          >
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Ex. Rahul Sharma"
                  className="w-full bg-white/5 border-b border-white/20 px-4 py-3 outline-none focus:border-gold transition-colors font-light"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Email Address</label>
                <input 
                  type="email" 
                  placeholder="rahul@example.com"
                  className="w-full bg-white/5 border-b border-white/20 px-4 py-3 outline-none focus:border-gold transition-colors font-light"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Event Type</label>
                <select className="w-full bg-white/5 border-b border-white/20 px-4 py-3 outline-none focus:border-gold transition-colors font-light appearance-none text-white/60">
                  <option>Wedding Ceremony</option>
                  <option>Pre-Wedding Shoot</option>
                  <option>Maternity Session</option>
                  <option>Fashion Editorial</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Event Date</label>
                <input 
                  type="date" 
                  className="w-full bg-white/5 border-b border-white/20 px-4 py-3 outline-none focus:border-gold transition-colors font-light text-white/60"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Your Story</label>
                <textarea 
                  rows={4}
                  placeholder="Tell us about your vision..."
                  className="w-full bg-white/5 border-b border-white/20 px-4 py-3 outline-none focus:border-gold transition-colors font-light resize-none"
                ></textarea>
              </div>
              
              <div className="md:col-span-2 flex flex-col md:flex-row items-center gap-6 mt-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  className="luxury-button w-full md:w-auto px-12 flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  Send Inquiry
                </motion.button>
                
                <div className="text-white/20 hidden md:block">OR</div>
                
                <motion.a
                  href="https://wa.me/919876543210"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] px-8 py-3 rounded-full w-full md:w-auto flex items-center justify-center gap-2 transition-all hover:bg-[#25D366]/20"
                >
                  <MessageSquare size={16} />
                  WhatsApp Message
                </motion.a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
