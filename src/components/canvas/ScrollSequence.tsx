"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent, useSpring } from "framer-motion";
import HeroText from "../sections/HeroText";

export default function ScrollSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loading, setLoading] = useState(true);
  const [progressVal, setProgressVal] = useState(0);

  const frameCount = 192;

  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];
    const handleLoad = () => {
      loadedCount++;
      setProgressVal(Math.round((loadedCount / frameCount) * 100));
      if (loadedCount === frameCount) {
        setImages(loadedImages);
        setLoading(false);
      }
    };

    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        const frameIndex = i.toString().padStart(5, '0');
        img.src = `/frames/${frameIndex}.png`;
        img.onload = handleLoad;
        img.onerror = handleLoad; // Skip missing frames to not hang
        loadedImages.push(img);
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth interpolation using a spring
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const currentIndex = useTransform(smoothProgress, [0, 1], [0, frameCount - 1]);

  useMotionValueEvent(currentIndex, "change", (latest) => {
    if (!canvasRef.current || images.length === 0) return;
    const index = Math.max(0, Math.min(Math.round(latest), frameCount - 1));
    const context = canvasRef.current.getContext("2d", { alpha: false });
    const img = images[index];
    
    if (context && img && img.complete && img.naturalHeight !== 0) {
      context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      const hRatio = canvasRef.current.width / img.width;
      const vRatio = canvasRef.current.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      const centerShift_x = (canvasRef.current.width - img.width * ratio) / 2;
      const centerShift_y = (canvasRef.current.height - img.height * ratio) / 2;
      
      context.fillStyle = "#0F223A";
      context.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      
      context.drawImage(img, 0, 0, img.width, img.height,
                        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
    }
  });

  useEffect(() => {
    if (images.length === 0 || !canvasRef.current) return;
    const canvas = canvasRef.current;
    
    const handleResize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        // draw initial frame
        const context = canvas.getContext("2d", { alpha: false });
        // Use current progress instead of always rendering index 0 on resize
        const index = Math.max(0, Math.min(Math.round(currentIndex.get()), frameCount - 1));
        const img = images[index];
        if (context && img && img.complete && img.naturalHeight !== 0) {
            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.max(hRatio, vRatio);
            const centerShift_x = (canvas.width - img.width * ratio) / 2;
            const centerShift_y = (canvas.height - img.height * ratio) / 2;
            
            context.fillStyle = "#0F223A";
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.drawImage(img, 0, 0, img.width, img.height,
                              centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
        }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [images, currentIndex]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-primary z-0">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        {loading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary z-50">
                <div className="text-gold-accent font-serif text-3xl mb-8 animate-pulse text-center px-4">Loading Cinematic Experience</div>
                <div className="w-64 max-w-[80vw] h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-gold-accent to-gold-light transition-all duration-300 ease-out" style={{ width: `${progressVal}%` }} />
                </div>
                <div className="mt-4 text-cream/50 text-sm font-light tracking-wide">{progressVal}%</div>
            </div>
        )}
        <canvas ref={canvasRef} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/20 pointer-events-none" /> {/* Subtle overly */}
        <HeroText progress={smoothProgress} />
      </div>
    </div>
  );
}
