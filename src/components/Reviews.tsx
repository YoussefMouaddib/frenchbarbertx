import { motion } from "framer-motion";
import { Star } from "lucide-react";

export function Reviews() {
  const reviews = [
    {
      name: "Michael T.",
      text: "The absolute best haircut I've had in Austin. The attention to detail is unmatched, and the hot towel face mask treatment felt like a true Parisian luxury experience.",
    },
    {
      name: "Carlos R.",
      text: "A master of his craft. He took his time with my beard trim, and the precision was incredible. The ambiance is dark, relaxing, and incredibly sophisticated.",
    },
    {
      name: "Aisha M.",
      text: "Brought my husband here before our wedding. The service was impeccable, and the blending of French and Middle Eastern techniques makes this place unique.",
    }
  ];

  return (
    <section id="reviews" className="py-24 md:py-32 bg-black relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl text-white mb-4"
          >
            Client <span className="text-gold italic">Témoignages</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-12 h-[1px] bg-gold mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-card p-8 flex flex-col justify-between hover:-translate-y-2 transition-transform duration-500"
            >
              <div>
                <div className="flex space-x-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="font-serif text-lg text-white/80 italic leading-relaxed mb-8">
                  "{review.text}"
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-[1px] bg-gold mr-4" />
                <span className="font-sans text-sm uppercase tracking-widest text-white/90">
                  {review.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
