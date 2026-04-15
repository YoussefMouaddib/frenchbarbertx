import { motion } from "framer-motion";
import { Button } from "./ui/button";

export function AboutServices() {
  const services = [
    { name: "Precision Haircuts", description: "Classic fades, tapers, and modern styling." },
    { name: "Beard Trims & Sculpting", description: "Straight razor finishes and beard conditioning." },
    { name: "Face Masks & Skincare", description: "Rejuvenating treatments, hot towels, and facial massages." },
    { name: "The Parisian Package", description: "Full service cut, shave, mask, and styling." },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-[#0a0a0a] relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* About Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
                The <span className="text-gold italic">Atelier</span>
              </h2>
              <div className="w-12 h-[1px] bg-gold mb-8" />
            </div>

            <p className="font-serif text-2xl text-white/80 leading-relaxed italic">
              "Licensed barber and hairdresser in Austin Texas, Paris France & the Middle East — 12 years of professional experience."
            </p>

            <div className="text-3xl tracking-widest space-x-2">
              <span>🇺🇸</span><span>🇫🇷</span><span>🇱🇧</span>
            </div>

            <p className="font-sans text-white/60 leading-loose font-light">
              Experience the meticulous craft of Parisian grooming blended with Middle Eastern hospitality. Every service is an unhurried, tactile experience designed to refine your personal style in an atmosphere of absolute luxury.
            </p>
          </motion.div>

          {/* Services Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-8 md:p-12 relative"
          >
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold/50" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-gold/50" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-gold/50" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold/50" />

            <h3 className="font-display text-3xl text-white mb-8 text-center">Services</h3>
            
            <div className="space-y-8">
              {services.map((service, i) => (
                <div key={i} className="group cursor-default">
                  <div className="flex flex-col mb-1">
                    <h4 className="font-display text-xl text-gold group-hover:text-white transition-colors duration-300">
                      {service.name}
                    </h4>
                  </div>
                  <p className="font-sans text-sm text-white/50 font-light">{service.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button asChild variant="outline" className="border-gold text-gold hover:bg-gold hover:text-black font-sans uppercase tracking-widest text-xs py-5 px-8 rounded-none">
                <a href="tel:+15129057235">Reserve a Chair</a>
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
