import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollSequence from "@/components/canvas/ScrollSequence";
import About from "@/components/sections/About";
import SpaceProgram from "@/components/sections/SpaceProgram";
import Cultural from "@/components/sections/Cultural";
import PerformingArts from "@/components/sections/PerformingArts";
import Events from "@/components/sections/Events";

export default function Home() {
  return (
    <main className="bg-primary min-h-screen antialiased selection:bg-gold-accent selection:text-primary">
      <Header />
      <ScrollSequence />
      {/* 
        The sections below the canvas are heavily layered. 
        We ensure they have a higher z-index and solid background so they properly cover 
        the sticky canvas once it scrolls into view. 
      */}
      <div className="relative z-10 bg-primary shadow-[0_-20px_50px_rgba(15,34,58,1)]">
          <About />
          <SpaceProgram />
          <Cultural />
          <PerformingArts />
          <Events />
          <Footer />
      </div>
    </main>
  );
}
