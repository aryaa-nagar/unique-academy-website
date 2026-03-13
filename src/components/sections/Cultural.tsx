"use client";
import { Flame, Landmark, Users } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function Cultural() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section className="relative py-32 bg-primary">
      {/* Background Motifs */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 0l15 15-15 15L15 15zM0 30l15-15 15 15-15 15zm30 30l15-15-15-15-15 15zm30-30l-15-15-15 15 15 15z\' fill=\'%23D4AF37\' fill-opacity=\'1\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")' }} />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-5/12" ref={ref}>
            <div className="relative aspect-[3/4] w-full max-w-lg mx-auto">
              {/* Background glow behind arch */}
              <div className="absolute inset-0 bg-gold-accent/10 rounded-full blur-3xl" />
              
              {/* Arch structure container */}
              <motion.div style={{ y }} className="absolute inset-0 border border-gold-accent/40 rounded-t-[12rem] rounded-b-xl overflow-hidden bg-secondary shadow-2xl group">
                <Image
                  src="/images/cultural-heritage.jpg"
                  alt="Cultural Heritage at Unique Academy"
                  fill
                  className="object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out z-0"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                
                {/* Subtle base gradient overlays */}
                <div className="absolute inset-0 bg-secondary/10 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-1000 z-10 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent z-20 pointer-events-none opacity-80 group-hover:opacity-40 transition-opacity duration-1000" />
              </motion.div>
            </div>
          </div>
          
          <div className="w-full md:w-7/12 mt-12 md:mt-0 space-y-8 pl-0 md:pl-8">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gold-accent leading-tight">
              Honoring Our <br />
              <span className="text-cream">Cultural Heritage</span>
            </h2>
            <p className="text-lg text-cream/80 leading-relaxed font-light">
              We strongly believe that a grounded cultural understanding paves the way for global success. Unique Academy intertwines modern education with the rich tapestry of Indian traditions.
            </p>
            
            <div className="space-y-6 mt-8">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full border border-gold-light/30 flex items-center justify-center flex-shrink-0 text-gold-light">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xl font-serif text-cream mb-2">Festivals & Celebrations</h4>
                  <p className="text-cream/60 font-light text-sm leading-relaxed">From vibrant Ram Navami celebrations to full-scale Diwali galas, we celebrate the essence of unity and devotion.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full border border-gold-light/30 flex items-center justify-center flex-shrink-0 text-gold-light">
                  <Landmark className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xl font-serif text-cream mb-2">Heritage Awareness</h4>
                  <p className="text-cream/60 font-light text-sm leading-relaxed">Special sessions dedicated to understanding our historical monuments, ancient scriptures, and values.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full border border-gold-light/30 flex items-center justify-center flex-shrink-0 text-gold-light">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xl font-serif text-cream mb-2">Indian Cultural Programs</h4>
                  <p className="text-cream/60 font-light text-sm leading-relaxed">Student-led initiatives showcasing regional diversity through attire, cuisine, and theater.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
