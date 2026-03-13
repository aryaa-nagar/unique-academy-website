import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function EnquiryPage() {
  return (
    <main className="bg-primary min-h-screen flex flex-col pt-20 antialiased">
      <Header />
      <div className="flex-1 flex items-center justify-center p-6 relative z-10 py-20">
        
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-accent/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full max-w-3xl bg-secondary/20 backdrop-blur-xl border border-white/10 rounded-3xl p-2 md:p-4 pb-0 relative overflow-hidden shadow-2xl flex flex-col items-center">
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
      <Footer />
    </main>
  );
}
