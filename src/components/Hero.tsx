import { Calendar, ArrowRight, ShieldCheck, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-br from-slate-50 via-teal-50/10 to-slate-50">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-mint/5 blur-3xl -z-10" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] rounded-full bg-primary/5 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left animate-slide-up">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-mint" />
              <span>Premium Dental Care in Rawalpindi</span>
            </div>
            
            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-slate-900 tracking-tight leading-[1.1] md:leading-[1.05]">
              Your Entire Family's Dental Care, <span className="gradient-text">Centralized.</span>
            </h1>
            
            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl font-normal leading-relaxed">
              Dr. Zoha Dental Clinic brings general, cosmetic, emergency, and specialized treatments under one roof. No office-hopping, no repeated histories—just centralized care tailored for you.
            </p>
            
            {/* Badges / Highlights */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-sm text-slate-600 font-medium">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-mint" />
                <span>Centralized Dental History</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-mint" />
                <span>Modern Digital Diagnostics</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 text-slate-700 bg-slate-100 px-2 py-0.5 rounded text-xs">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  <span>10:00 AM - 2:00 PM</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="https://wa.me/923309282285"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-accent text-white hover:bg-accent-dark font-semibold text-base transition-all shadow-lg shadow-accent/25 hover:shadow-xl hover:-translate-y-0.5 duration-200"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Appointment via WhatsApp</span>
              </a>
              <a
                href="#services"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-base transition-all hover:-translate-y-0.5 duration-200"
              >
                <span>View Our Services</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right Column: Visual Showcase */}
          <div className="lg:col-span-5 relative animate-fade-in">
            {/* Image Container with Custom Styling */}
            <div className="relative mx-auto max-w-[420px] lg:max-w-none">
              {/* Backglow decoration */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-mint opacity-20 blur-2xl rounded-2xl -z-10 transform scale-95" />
              
              {/* Image Frame */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] sm:aspect-square lg:aspect-[4/5] xl:aspect-[1/1] bg-slate-200">
                <img
                  src="/images/dental_hero.png"
                  alt="Dental Clinic - State-of-the-Art Care"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  loading="eager"
                />
              </div>
              
              {/* Overlay Stat/Feature badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 hidden sm:flex">
                <div className="w-12 h-12 rounded-xl bg-mint/10 flex items-center justify-center text-mint">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-6 h-6">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div className="text-left">
                  <span className="block font-heading font-extrabold text-slate-800 text-base leading-tight">All-In-One clinic</span>
                  <span className="block text-slate-500 text-xs mt-0.5">Centralized dental files</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
