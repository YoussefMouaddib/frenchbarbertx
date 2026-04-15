import { motion } from "framer-motion";
import { Instagram, MapPin, Phone, Clock } from "lucide-react";
import { Button } from "./ui/button";

export function FooterContact() {
  return (
    <footer id="contact" className="bg-[#050505] pt-24 pb-12 border-t border-white/5 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="font-display text-4xl text-white">
              Visit <span className="text-gold italic">Us</span>
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="text-gold mt-1 shrink-0" size={20} />
                <div>
                  <h4 className="font-sans text-sm uppercase tracking-widest text-white/50 mb-1">Location</h4>
                  <p className="font-serif text-xl text-white/90">12609 Dessau Rd Ste 102<br/>Austin, TX 78754</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Phone className="text-gold mt-1 shrink-0" size={20} />
                <div>
                  <h4 className="font-sans text-sm uppercase tracking-widest text-white/50 mb-1">Phone</h4>
                  <a href="tel:+15129057235" className="font-serif text-xl text-white/90 hover:text-gold transition-colors duration-300">
                    (512) 905-7235
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Clock className="text-gold mt-1 shrink-0" size={20} />
                <div>
                  <h4 className="font-sans text-sm uppercase tracking-widest text-white/50 mb-1">Hours</h4>
                  <p className="font-serif text-xl text-white/90">Open 24 Hours<br/><span className="text-base text-white/60">Monday – Sunday</span></p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col justify-center items-start md:items-end text-left md:text-right"
          >
            <p className="font-serif text-3xl text-gold italic mb-8">"À votre service"</p>
            
            <div className="flex space-x-4 mb-8">
              <a 
                href="https://www.instagram.com/frenchbarber512/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-gold hover:text-gold transition-colors duration-300"
              >
                <Instagram size={20} />
              </a>
            </div>

            <Button asChild className="bg-gold text-black hover:bg-white hover:text-black font-sans uppercase tracking-widest text-sm py-6 px-10 rounded-none transition-all duration-300">
              <a href="tel:+15129057235">Book Now</a>
            </Button>
          </motion.div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-white/40 font-sans text-xs uppercase tracking-widest">
          <p>© {new Date().getFullYear()} French Barber & Beauty Salon. Austin TX.</p>
          <p className="mt-4 md:mt-0 font-serif italic text-sm normal-case text-gold/60">Bienvenue</p>
        </div>
        
      </div>
    </footer>
  );
}
