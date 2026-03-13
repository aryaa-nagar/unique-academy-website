import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-primary pt-20 pb-10 border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="font-serif text-2xl text-gold-accent mb-4">Unique Academy</h2>
          <p className="text-cream/70 max-w-sm mb-6 leading-relaxed">
            Where Knowledge Meets Curiosity. An RBSE Affiliated Institution.
          </p>
          <div className="flex gap-4">
            <Link 
              href="https://www.instagram.com/uniqueacademysecondryschool?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-gold-accent/30 flex items-center justify-center text-gold-accent hover:bg-gold-accent hover:text-primary transition-colors cursor-pointer"
            >
              ig
            </Link>
          </div>
        </div>
        
        <div>
          <h3 className="font-serif text-lg text-gold-accent mb-4">Contact Us</h3>
          <ul className="space-y-3 text-cream/80 text-sm">
            <li>
              <Link href="tel:+919928785669" className="hover:text-gold-light transition-colors">
                +91 99287 85669
              </Link>
            </li>
            <li>
              <Link href="mailto:uniqueacademy125@gmail.com" className="hover:text-gold-light transition-colors">
                uniqueacademy125@gmail.com
              </Link>
            </li>
            <li className="leading-relaxed">
              Do Khambe, Balita Rd, near Shitla Mata Mandir,<br />
              Kunadi, Electricity Board Area,<br />
              Kota, Rajasthan 324008
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-lg text-gold-accent mb-4">Location</h3>
          <Link 
            href="https://maps.app.goo.gl/n2rHEWCaBQ2aFvxY9" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full h-32 bg-secondary rounded-lg border border-white/10 overflow-hidden group relative"
          >
            <Image 
              src="/images/map-thumbnail.png"
              alt="Google Maps Location"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-primary/60 group-hover:bg-primary/10 transition-colors duration-500 z-10" />
            <div className="absolute inset-0 flex items-center justify-center z-20 group-hover:opacity-0 transition-opacity duration-500">
              <span className="text-cream font-bold text-lg drop-shadow-lg tracking-wide">
                View on Google Maps
              </span>
            </div>
          </Link>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-cream/50">
        <p>&copy; {new Date().getFullYear()} Unique Academy. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <Link href="#" className="hover:text-cream transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-cream transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
