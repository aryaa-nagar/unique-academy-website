import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CheckCircle2, Music, Monitor, ShieldCheck, Maximize, Smile, Sparkles } from "lucide-react";

export default function EnquiryPage() {
  const benefits = [
    { text: "AI Based Smart Classes", icon: <Monitor className="w-5 h-5 text-gold-accent" /> },
    { text: "Music Classes Available", icon: <Music className="w-5 h-5 text-gold-accent" /> },
    { text: "Large Open Playground", icon: <Smile className="w-5 h-5 text-gold-accent" /> },
    { text: "Computer Lab", icon: <Monitor className="w-5 h-5 text-gold-accent" /> },
    { text: "CCTV Surveillance", icon: <ShieldCheck className="w-5 h-5 text-gold-accent" /> },
    { text: "Spacious Classrooms", icon: <Maximize className="w-5 h-5 text-gold-accent" /> },
    { text: "Safe and Positive Environment", icon: <CheckCircle2 className="w-5 h-5 text-gold-accent" /> },
  ];

  return (
    <main className="bg-primary min-h-screen flex flex-col pt-20 antialiased">
      <Header />
      
      <div className="flex-1 w-full max-w-7xl mx-auto px-6 py-12 md:py-20 relative z-10">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-accent/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start relative z-10">
          
          {/* Left Column: Admission Campaign Section */}
          <div className="flex flex-col space-y-8 order-1">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-accent/10 border border-gold-accent/20 text-gold-light text-sm font-medium tracking-wide">
                <Sparkles className="w-4 h-4" />
                <span>Session 2026–27</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-cream leading-tight">
                Unique Academy Sr. Secondary School
              </h1>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-serif text-gold-light">Our Benefits</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-colors duration-300">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-accent/10 flex items-center justify-center shadow-inner">
                      {benefit.icon}
                    </div>
                    <span className="text-cream/90 font-medium tracking-wide">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <div className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold-accent to-gold-light text-primary rounded-2xl font-bold text-xl tracking-wider shadow-[0_0_30px_rgba(234,179,8,0.3)]">
                FREE ADMISSION (RTE)
              </div>
            </div>
          </div>

          {/* Right Column: Google Form */}
          <div className="w-full bg-secondary/20 backdrop-blur-xl border border-white/10 rounded-3xl p-2 md:p-4 pb-0 relative overflow-hidden shadow-2xl flex flex-col items-center order-2">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-accent to-transparent opacity-50 z-20" />

            <div className="w-full flex justify-center rounded-xl overflow-hidden" style={{ minHeight: '900px' }}>
              <iframe 
                src="https://docs.google.com/forms/d/e/1FAIpQLSd5U7UEYTpr1teHpmIirOAP0UdCZBAgRVaZHTLi7CXLtGViKA/viewform?embedded=true" 
                width="100%" 
                height="901" 
                frameBorder="0" 
                marginHeight={0} 
                marginWidth={0}
                className="-mt-2"
              >
                Loading…
              </iframe>
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </main>
  );
}
