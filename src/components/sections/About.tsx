import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-32 bg-primary relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-accent/5 rounded-full blur-3xl pointer-events-none translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-3xl pointer-events-none -translate-x-1/2 translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row gap-16 items-center">
        <div className="w-full md:w-1/2 space-y-8">
          <div className="inline-flex items-center gap-4">
            <div className="h-[1px] w-12 bg-gold-accent" />
            <span className="text-gold-accent tracking-widest uppercase text-sm font-semibold">Our Philosophy</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream leading-tight">
            Holistic Development for the Modern Mind
          </h2>
          <p className="text-lg text-cream/80 leading-relaxed font-light">
            Unique Academy is an RBSE (Rajasthan Board of Secondary Education) affiliated school committed to the holistic growth of our students. We believe education extends far beyond textbooks.
          </p>
          <p className="text-lg text-cream/80 leading-relaxed font-light">
            Our institution strikes the perfect balance—marrying strong academic foundations with cultural awareness, creative expression, and scientific curiosity. We prepare students for the future while honoring the traditions of our past.
          </p>
          <div className="pt-4 mt-8 border-t border-white/10 flex gap-12">
            <div>
              <div className="font-serif text-3xl text-gold-accent mb-2">RBSE</div>
              <div className="text-sm text-cream/60">Affiliated</div>
            </div>
            <div>
              <div className="font-serif text-3xl text-gold-accent mb-2">100%</div>
              <div className="text-sm text-cream/60">Commitment</div>
            </div>
          </div>
        </div>
        
        <div className="w-full md:w-1/2">
          <div className="aspect-[4/5] relative rounded-2xl overflow-hidden border border-white/10 group shadow-2xl">
            <div className="absolute inset-0 bg-secondary/40 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-700 z-10" />
            <Image
              src="/images/campus-life.jpg"
              alt="Campus Life at Unique Academy"
              fill
              className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
