"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, PartyPopper } from "lucide-react";
import CalendarModal from "../ui/CalendarModal";

const UPCOMING_EVENTS = [
  {
    id: 1,
    title: "Annual School Fest - 'Udaan'",
    date: "November 15, 2026",
    category: "Fest",
    desc: "A vibrant 2-day extravaganza featuring student dance performances, art showcases, and creative student-led competitions."
  },
  {
    id: 2,
    title: "Space Exploration Workshop",
    date: "October 20, 2026",
    category: "Science",
    desc: "Hands-on model rocketry session and evening stargazing with high-powered telescopes."
  },
  {
    id: 3,
    title: "Diwali Heritage Celebration",
    date: "October 30, 2026",
    category: "Culture",
    desc: "Traditional attire day, Diya painting, and a special assembly highlighting the victory of light over darkness."
  },
  {
    id: 4,
    title: "Term I Examinations Begin",
    date: "September 10, 2026",
    category: "Academics",
    desc: "RBSE board-pattern examinations for all senior secondary students."
  }
];

export default function Events() {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  return (
    <section className="py-32 bg-primary relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream mb-4">
              Events & <span className="text-gold-light italic">Announcements</span>
            </h2>
            <p className="text-cream/60 font-light max-w-lg">
              Stay updated with our latest school activities, holidays, and student-led initiatives.
            </p>
          </div>
          <button 
            onClick={() => setIsCalendarOpen(true)}
            className="px-6 py-3 rounded-full border border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-primary transition-colors flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            View Full Calendar
          </button>
        </div>

        {/* Horizontal Scrolling Cards effect simulated through a generic grid that's scrollable on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {UPCOMING_EVENTS.map((evt, idx) => (
            <motion.div 
              key={evt.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-secondary/30 border border-white/5 rounded-2xl p-6 hover:bg-secondary/60 hover:border-gold-accent/40 transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="text-xs font-semibold tracking-wider uppercase text-gold-accent bg-gold-accent/10 px-3 py-1 rounded-full">
                  {evt.category}
                </span>
                {evt.category === 'Fest' && <PartyPopper className="text-gold-light w-5 h-5" />}
              </div>
              <h3 className="font-serif text-xl text-cream mb-2 group-hover:text-gold-light transition-colors">{evt.title}</h3>
              <div className="text-xs text-cream/40 mb-4">{evt.date}</div>
              <p className="text-cream/70 font-light text-sm line-clamp-3">
                {evt.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      
      <CalendarModal isOpen={isCalendarOpen} onClose={() => setIsCalendarOpen(false)} />
    </section>
  );
}
