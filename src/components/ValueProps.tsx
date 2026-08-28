import { Database, Landmark, ShieldAlert, ArrowUpRight } from 'lucide-react';

export default function ValueProps() {
  const props = [
    {
      icon: <Database className="w-6 h-6 text-mint" />,
      title: "Centralized Dental History",
      description: "Keep all your dental files, x-rays, and treatment notes in one secure database. This prevents critical miscommunications and saves you from repeating your medical history to different providers."
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-mint" />,
      title: "All-in-One Dental Care",
      description: "Receive general checkups, emergency treatments, cosmetic enhancements, and specialized dental care in a single location, completely removing the hassle of office-hopping."
    },
    {
      icon: <Landmark className="w-6 h-6 text-mint" />,
      title: "Askari 14 Rawalpindi Location",
      description: "Conveniently located at Alvi Arcade Gate, Street 2, opposite Askari 14. Accessible parking, modern facilities, and a local clinic committed to Rawalpindi families."
    }
  ];

  return (
    <section id="why-us" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-mint font-semibold">The Zoha Difference</h2>
          <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 tracking-tight">
            Designed for Your Comfort & Convenience
          </h3>
          <p className="text-slate-500 text-base sm:text-lg">
            We streamline dental care so you can focus on your smile. Here is why Rawalpindi families trust us.
          </p>
        </div>

        {/* Props Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {props.map((prop, idx) => (
            <div 
              key={idx} 
              className="group relative p-8 rounded-2xl border border-slate-100 hover:border-slate-200 bg-slate-50/50 hover:bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-left flex flex-col justify-between"
            >
              <div>
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {prop.icon}
                </div>
                
                {/* Content */}
                <h4 className="text-lg font-heading font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                  {prop.title}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {prop.description}
                </p>
              </div>
              
              <div className="mt-6 flex items-center gap-1 text-xs font-semibold text-primary group-hover:text-mint transition-colors">
                <span>Learn more</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
