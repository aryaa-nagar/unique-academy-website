import fs from 'fs';
import path from 'path';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GalleryGrid from "@/components/sections/GalleryGrid";

export default function GalleryPage() {
  const galleryDir = path.join(process.cwd(), 'public', 'images', 'gallery');
  let images: string[] = [];
  try {
    if (fs.existsSync(galleryDir)) {
      const files = fs.readdirSync(galleryDir);
      images = files.filter(f => /\.(jpg|jpeg|png|gif|webp)$/i.test(f)).map(f => `/images/gallery/${f}`);
    }
  } catch (error) {
    console.error("Gallery read error:", error);
  }

  return (
    <main className="bg-primary min-h-screen flex flex-col pt-20 antialiased">
      <Header />
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 py-20 relative z-10">
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-gold-accent/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />
        
        <div className="text-center mb-16 relative">
          <span className="text-gold-accent tracking-widest uppercase text-sm font-semibold mb-4 block">Capturing Memories</span>
          <h1 className="font-serif text-5xl md:text-6xl text-cream mb-6">Campus Gallery</h1>
          <p className="text-cream/70 max-w-2xl mx-auto font-light leading-relaxed">
            A visual journey through our cultural events, space workshops, annual fest, and everyday school activities. Witness the vibrancy of Unique Academy.
          </p>
        </div>

        <GalleryGrid initialImages={images} />
      </div>
      <Footer />
    </main>
  );
}
