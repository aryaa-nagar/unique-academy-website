"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-primary/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold-accent/50 group-hover:border-gold-accent transition-colors duration-300">
            <Image
              src="/emblem.jpeg"
              alt="Unique Academy Emblem"
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>
          <span className="font-serif text-xl tracking-wider text-cream group-hover:text-gold-light transition-colors duration-300">
            Unique Academy
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <Link href="/#about" className="hover:text-gold-accent transition-colors">About</Link>
          <Link href="/#programs" className="hover:text-gold-accent transition-colors">Programs</Link>
          <Link href="/gallery" className="hover:text-gold-accent transition-colors">Gallery</Link>
          <Link href="/enquiry" className="px-5 py-2.5 rounded-full border border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-primary transition-all duration-300">
            Enquiry
          </Link>
        </nav>

        <button 
          className="md:hidden text-cream hover:text-gold-accent transition-colors z-[60]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`md:hidden absolute top-20 left-0 right-0 bg-primary/95 backdrop-blur-lg border-b border-white/10 flex flex-col items-center py-8 gap-6 shadow-2xl transition-all duration-300 transform origin-top ${
          isMobileMenuOpen ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0 pointer-events-none"
        }`}
      >
        <Link href="/#about" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-medium tracking-wide hover:text-gold-accent transition-colors text-cream">About</Link>
        <Link href="/#programs" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-medium tracking-wide hover:text-gold-accent transition-colors text-cream">Programs</Link>
        <Link href="/gallery" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-medium tracking-wide hover:text-gold-accent transition-colors text-cream">Gallery</Link>
        <Link href="/enquiry" onClick={() => setIsMobileMenuOpen(false)} className="px-8 py-3 mt-2 rounded-full border border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-primary transition-all duration-300 text-xl font-medium">
          Enquiry
        </Link>
      </div>
    </header>
  );
}
