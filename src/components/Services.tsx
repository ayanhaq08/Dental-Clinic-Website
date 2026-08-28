import { useState } from 'react';
import { Sparkles, Activity, ShieldCheck, Heart, ArrowRight } from 'lucide-react';

type ServiceItem = {
  name: string;
  description: string;
  category: 'diagnostic' | 'cosmetic' | 'advanced';
};

export default function Services() {
  const [activeTab, setActiveTab] = useState<'all' | 'diagnostic' | 'cosmetic' | 'advanced'>('all');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'diagnostic', label: 'Diagnostic & Preventive' },
    { id: 'cosmetic', label: 'Cosmetic & Restorative' },
    { id: 'advanced', label: 'Advanced & Specialized' }
  ];

  const servicesList: ServiceItem[] = [
    // Diagnostic & Preventive
    {
      name: "Checkup / Examination",
      description: "Comprehensive oral exam assessing teeth, gums, and overall oral health to detect issues early.",
      category: "diagnostic"
    },
    {
      name: "Digital X-Rays",
      description: "Low-radiation, high-definition digital imaging to identify hidden dental structures and decay.",
      category: "diagnostic"
    },
    {
      name: "Scaling & Polishing",
      description: "Professional cleaning to remove tartar, plaque build-up, and superficial stains for fresh breath.",
      category: "diagnostic"
    },
    {
      name: "Extractions",
      description: "Safe, pain-free extraction of damaged or crowded teeth, including wisdom teeth removal.",
      category: "diagnostic"
    },
    
    // Cosmetic & Restorative
    {
      name: "Teeth Whitening",
      description: "Professional whitening treatments that safely lift deep stains and brighten your smile.",
      category: "cosmetic"
    },
    {
      name: "Tooth Colored Fillings",
      description: "Composite restorations that blend seamlessly with your natural teeth to repair cavities.",
      category: "cosmetic"
    },
    {
      name: "Veneers",
      description: "Ultra-thin porcelain or composite shells bonded to the front of teeth for instant transformation.",
      category: "cosmetic"
    },
    {
      name: "Smile Makeover",
      description: "A customized combination of cosmetic procedures designed to build your dream aesthetic smile.",
      category: "cosmetic"
    },
    
    // Advanced & Specialized
    {
      name: "Root Canal Treatment",
      description: "Gentle therapy to save infected teeth, removing bacteria and sealing the canals safely.",
      category: "advanced"
    },
    {
      name: "Crowns & Bridges",
      description: "Custom-made dental prosthetics to restore damaged teeth or fill gaps between missing teeth.",
      category: "advanced"
    },
    {
      name: "Full & Partial Dentures",
      description: "Premium, custom-crafted removable dentures that restore chewing functionality and look natural.",
      category: "advanced"
    },
    {
      name: "Dental Implants",
      description: "Permanent titanium posts anchored in the jaw to support natural-looking artificial crowns.",
      category: "advanced"
    },
    {
      name: "Orthodontic Treatment",
      description: "Braces and aligners designed to correct misalignment, gaps, and restore bite functionality.",
      category: "advanced"
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'diagnostic':
        return <Activity className="w-5 h-5 text-primary" />;
      case 'cosmetic':
        return <Sparkles className="w-5 h-5 text-mint" />;
      case 'advanced':
        return <ShieldCheck className="w-5 h-5 text-accent" />;
      default:
        return <Heart className="w-5 h-5 text-primary" />;
    }
  };

  const filteredServices = activeTab === 'all' 
    ? servicesList 
    : servicesList.filter(s => s.category === activeTab);

  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-mint font-semibold">Our Treatments</h2>
          <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 tracking-tight">
            Comprehensive Care Under One Roof
          </h3>
          <p className="text-slate-500 text-sm sm:text-base">
            Get all necessary treatments at a single location. Centralized clinical files mean seamless transitions and consistent outcomes.
          </p>
        </div>

        {/* Categories Tabs Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id as any)}
              className={`px-5 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                activeTab === cat.id
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'bg-white text-slate-600 hover:text-primary border border-slate-100 hover:border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, idx) => (
            <div 
              key={idx} 
              className="glass-card hover:bg-white p-6 rounded-2xl border border-slate-200/60 text-left flex flex-col justify-between hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-0.5 group"
            >
              <div>
                {/* Header Icon + Category Badge */}
                <div className="flex justify-between items-center mb-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center group-hover:bg-slate-200 transition-colors">
                    {getCategoryIcon(service.category)}
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                    service.category === 'diagnostic' ? 'bg-primary/5 text-primary' :
                    service.category === 'cosmetic' ? 'bg-mint/10 text-mint' : 'bg-accent/10 text-accent'
                  }`}>
                    {service.category === 'diagnostic' ? 'Diagnostic' :
                     service.category === 'cosmetic' ? 'Cosmetic' : 'Advanced'}
                  </span>
                </div>

                <h4 className="text-base sm:text-lg font-heading font-extrabold text-slate-800 mb-2 group-hover:text-primary transition-colors">
                  {service.name}
                </h4>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Action link */}
              <div className="mt-6 flex items-center justify-between text-xs font-semibold text-primary/80 group-hover:text-primary transition-colors border-t border-slate-100 pt-4">
                <span>Inquire details</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
