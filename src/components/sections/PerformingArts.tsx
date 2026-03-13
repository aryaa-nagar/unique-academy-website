"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function PerformingArts() {
  return (
    <section className="py-32 bg-gradient-to-br from-primary via-secondary to-primary relative overflow-hidden">
      {/* Stage spotlight effects */}
      <div className="absolute top-[-20%] left-1/4 w-[40%] h-[150%] bg-gold-light/5 rotate-[-15deg] blur-[100px] pointer-events-none" />
      <div className="absolute top-[-20%] right-1/4 w-[40%] h-[150%] bg-white/5 rotate-[15deg] blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-gold-accent tracking-widest uppercase text-sm font-semibold mb-4 block">Elegance & Expression</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream mb-6 leading-tight">
            The Performing Arts
          </h2>
          <p className="text-lg text-cream/70 font-light leading-relaxed">
            Artistic exposure is a fundamental pillar of our academy. We cultivate grace, discipline, and emotional expression through rigorous classical dance training and prominent stage performances.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10"
          >
            <div className="absolute inset-0 bg-primary/20 group-hover:opacity-0 transition-opacity duration-500 z-10 pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/90 to-transparent z-20 pointer-events-none" />
            <Image src="/images/katthak.png" alt="Kathak Performance" fill className="object-cover transition-transform duration-700 group-hover:scale-105 z-0" sizes="(max-width: 768px) 100vw, 33vw" />
            
            <div className="absolute bottom-0 left-0 w-full p-8 z-30 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="font-serif text-3xl text-gold-accent mb-2">Kathak</h3>
              <p className="text-cream/80 font-light text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                Storytelling through rhythmic footwork and expressive gestures.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 md:-translate-y-12"
          >
            <div className="absolute inset-0 bg-primary/20 group-hover:opacity-0 transition-opacity duration-500 z-10 pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/90 to-transparent z-20 pointer-events-none" />
            <Image src="/images/bhotti.png" alt="Bharatanatyam Performance" fill className="object-cover transition-transform duration-700 group-hover:scale-105 z-0" sizes="(max-width: 768px) 100vw, 33vw" />
            
            <div className="absolute bottom-0 left-0 w-full p-8 z-30 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="font-serif text-3xl text-gold-accent mb-2">Bharatanatyam</h3>
              <p className="text-cream/80 font-light text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                The ancient discipline of spiritual expression and devotion.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10"
          >
            <div className="absolute inset-0 bg-primary/20 group-hover:opacity-0 transition-opacity duration-500 z-10 pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/90 to-transparent z-20 pointer-events-none" />
            <Image src="/images/student-performances.jpg" alt="Student Performances" fill className="object-cover transition-transform duration-700 group-hover:scale-105 z-0" sizes="(max-width: 768px) 100vw, 33vw" />
            
            <div className="absolute bottom-0 left-0 w-full p-8 z-30 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="font-serif text-3xl text-gold-accent mb-2">Student Performances</h3>
              <p className="text-cream/80 font-light text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                Showcasing the incredible talent and dedication of our students.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
