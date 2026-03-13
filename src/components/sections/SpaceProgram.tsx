"use client";
import { useEffect, useRef } from "react";
import { Telescope, Rocket, Sparkles } from "lucide-react";

export default function SpaceProgram() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 200 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5,
      alpha: Math.random(),
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0F223A"; // primary color
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw subtle gradient
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width
      );
      gradient.addColorStop(0, "rgba(30, 58, 95, 0.4)"); // secondary color
      gradient.addColorStop(1, "rgba(15, 34, 58, 1)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        star.x += star.vx;
        star.y += star.vy;

        if (star.x < 0) star.x = canvas.width;
        if (star.x > canvas.width) star.x = 0;
        if (star.y < 0) star.y = canvas.height;
        if (star.y > canvas.height) star.y = 0;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 241, 232, ${star.alpha})`; // cream color
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="programs" className="relative py-32 overflow-hidden text-cream min-h-screen flex items-center">
      <div className="absolute inset-0 z-0">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Sparkles className="w-12 h-12 text-gold-accent mx-auto mb-6" />
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 text-gold-light">
            Space & Astronomy Program
          </h2>
          <p className="text-lg md:text-xl text-cream/80 font-light leading-relaxed">
            We look beyond the horizon. Our specialized programs are designed to ignite scientific curiosity and foster a deep understanding of the cosmos among eager minds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-secondary/40 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:bg-secondary/60 hover:border-gold-accent/50 transition-all duration-300 group">
            <Telescope className="w-10 h-10 text-gold-accent mb-6 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-2xl font-serif mb-4 text-cream">Astronomy Workshops</h3>
            <p className="text-cream/70 font-light leading-relaxed">
              Interactive sessions observing celestial events, understanding planetary movements, and exploring the night sky through advanced telescopes.
            </p>
          </div>

          <div className="bg-secondary/40 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:bg-secondary/60 hover:border-gold-accent/50 transition-all duration-300 group">
            <Rocket className="w-10 h-10 text-gold-accent mb-6 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-2xl font-serif mb-4 text-cream">Space Science Sessions</h3>
            <p className="text-cream/70 font-light leading-relaxed">
              Theoretical and practical knowledge led by experts covering orbital mechanics, astrophysics, and the history of space exploration.
            </p>
          </div>

          <div className="bg-secondary/40 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:bg-secondary/60 hover:border-gold-accent/50 transition-all duration-300 md:col-span-2 lg:col-span-1 group">
            <Sparkles className="w-10 h-10 text-gold-accent mb-6 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-2xl font-serif mb-4 text-cream">Hands-on Activities</h3>
            <p className="text-cream/70 font-light leading-relaxed">
              Model rocketry, planetary surface terrain modeling tailormade for curious students.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
