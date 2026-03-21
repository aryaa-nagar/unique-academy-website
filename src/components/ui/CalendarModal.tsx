"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface CalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const getHolidayTooltip = (month: number, day: number) => {
  const m = month; // 1-12
  const d = day;
  
  if (m === 3 && [21, 26, 31].includes(d)) return "School Holiday";
  if (m === 4 && [3, 11, 14].includes(d)) return "School Holiday";
  if (m === 5 && d >= 17 && d <= 31) return "Summer Break";
  if (m === 6 && d >= 1 && d <= 30) return "Summer Break";
  if (m === 8 && [9, 15, 16].includes(d)) return "School Holiday";
  if (m === 9 && [2, 5, 22, 30].includes(d)) return "School Holiday";
  if (m === 10 && d === 2) return "School Holiday";
  if (m === 11 && d === 5) return "School Holiday";
  if (m === 12 && d >= 25 && d <= 31) return "Winter Break";
  
  return null;
};

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
const DAYS_OF_WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export default function CalendarModal({ isOpen, onClose }: CalendarModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-12">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/80 backdrop-blur-md"
          />
          
          {/* Modal content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-7xl max-h-full bg-[#0a1628] border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex-shrink-0 flex items-center justify-between p-6 md:px-10 border-b border-white/5 bg-secondary/30 relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-accent to-transparent opacity-30" />
              <h2 className="text-3xl md:text-4xl font-serif text-cream">2026 Academic Calendar</h2>
              <button 
                onClick={onClose} 
                className="p-2 text-cream/50 hover:text-gold-accent hover:bg-white/5 rounded-full transition-colors focus:outline-none"
              >
                <X className="w-7 h-7" />
              </button>
            </div>
            
            {/* Scrollable Month Grid */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-hide">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                {MONTHS.map((monthName, mIdx) => {
                  const month = mIdx + 1;
                  const year = 2026;
                  const firstDay = new Date(year, mIdx, 1).getDay();
                  const daysInMonth = new Date(year, mIdx + 1, 0).getDate();
                  
                  const blanks = Array.from({ length: firstDay }, (_, i) => i);
                  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
                  
                  return (
                    <div key={monthName} className="bg-primary/40 border border-white/5 rounded-2xl p-5 hover:border-gold-accent/20 transition-colors">
                      <h3 className="text-xl font-serif text-gold-light mb-5 text-center">{monthName}</h3>
                      <div className="grid grid-cols-7 gap-1 mb-2">
                        {DAYS_OF_WEEK.map(day => (
                          <div key={day} className="text-center text-xs font-semibold text-cream/30 uppercase tracking-wider">{day}</div>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {blanks.map(blank => (
                          <div key={`blank-${blank}`} className="aspect-square" />
                        ))}
                        {days.map(day => {
                          const tooltip = getHolidayTooltip(month, day);
                          const isHoliday = !!tooltip;
                          
                          return (
                            <div key={day} className="relative group aspect-square flex items-center justify-center p-0.5">
                              <div className={`
                                w-full h-full flex items-center justify-center rounded-full text-sm transition-all duration-300
                                ${isHoliday ? 'bg-gold-accent/20 text-gold-accent font-bold border border-gold-accent/40 hover:bg-gold-accent hover:text-primary cursor-help shadow-[0_0_10px_rgba(234,179,8,0.2)] hover:shadow-[0_0_15px_rgba(234,179,8,0.4)] hover:scale-110' : 'text-cream/80 hover:bg-white/10 cursor-default'}
                              `}>
                                {day}
                              </div>
                              
                              {/* Tooltip */}
                              {isHoliday && (
                                <div className="absolute bottom-[110%] left-1/2 -translate-x-1/2 mb-1 px-3 py-1.5 bg-secondary border border-gold-accent/30 text-gold-accent text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-50 shadow-xl font-medium tracking-wide">
                                  {tooltip}
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Legend Footer */}
            <div className="flex-shrink-0 border-t border-white/5 px-6 py-4 flex justify-center sm:justify-end gap-8 bg-secondary/30">
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-gold-accent/20 border border-gold-accent/40" />
                <span className="text-sm text-cream/70 font-medium tracking-wide">School Holiday & Breaks</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
