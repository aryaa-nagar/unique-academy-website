"use client";
import { motion, MotionValue, useTransform } from "framer-motion";

export default function HeroText({ progress }: { progress: MotionValue<number> }) {
  const op1 = useTransform(progress, [0, 0.15, 0.25, 0.3], [1, 1, 0, 0]);
  const op2 = useTransform(progress, [0.25, 0.35, 0.5, 0.55], [0, 1, 1, 0]);
  const op3 = useTransform(progress, [0.5, 0.6, 0.75, 0.8], [0, 1, 1, 0]);
  const op4 = useTransform(progress, [0.75, 0.85, 1, 1], [0, 1, 1, 1]);

  const y1 = useTransform(progress, [0, 0.25], [0, -80]);
  const y2 = useTransform(progress, [0.25, 0.5], [80, -80]);
  const y3 = useTransform(progress, [0.5, 0.75], [80, -80]);
  const y4 = useTransform(progress, [0.75, 1], [80, 0]);

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-6 text-center z-20">
      <motion.div style={{ opacity: op1, y: y1 }} className="absolute flex flex-col items-center max-w-4xl w-full">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-cream mb-6 tracking-tight drop-shadow-2xl">UNIQUE ACADEMY</h1>
        <p className="text-xl md:text-3xl text-gold-accent font-light italic drop-shadow-md">“Where Knowledge Meets Curiosity”</p>
      </motion.div>

      <motion.div style={{ opacity: op2, y: y2 }} className="absolute flex flex-col items-center max-w-4xl w-full">
        <h2 className="font-serif text-4xl md:text-6xl text-gold-light mb-6 tracking-wide drop-shadow-xl">RBSE Affiliated Institution</h2>
        <p className="text-lg md:text-2xl text-cream/90 font-light leading-relaxed max-w-2xl drop-shadow-md">Building strong academic foundations.</p>
      </motion.div>

      <motion.div style={{ opacity: op3, y: y3 }} className="absolute flex flex-col items-center max-w-4xl w-full">
        <h2 className="font-serif text-4xl md:text-6xl text-gold-light mb-6 tracking-wide drop-shadow-xl text-center">Science & Space Programs</h2>
        <p className="text-lg md:text-2xl text-cream/90 font-light leading-relaxed max-w-3xl drop-shadow-md">Workshops designed to ignite curiosity about astronomy and space exploration.</p>
      </motion.div>

      <motion.div style={{ opacity: op4, y: y4 }} className="absolute flex flex-col items-center max-w-4xl w-full">
        <h2 className="font-serif text-4xl md:text-6xl text-gold-light mb-6 tracking-wide drop-shadow-xl text-center">Culture • Heritage • Excellence</h2>
        <p className="text-lg md:text-2xl text-cream/90 font-light leading-relaxed max-w-3xl drop-shadow-md">Preparing students academically while preserving Indian traditions.</p>
      </motion.div>
    </div>
  );
}
