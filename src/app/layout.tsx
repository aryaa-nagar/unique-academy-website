import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: 'Unique Academy | Where Knowledge Meets Curiosity',
  description: 'RBSE Affiliated Institution committed to holistic student development, space programs, and cultural heritage.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased text-cream bg-primary selection:bg-gold-accent selection:text-primary`}>
        {children}
      </body>
    </html>
  );
}
