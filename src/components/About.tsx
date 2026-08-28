import { Stethoscope, ClipboardList } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <ClipboardList className="w-5 h-5 text-mint" />,
      title: "Centralized Care Model",
      text: "All treatments are recorded in a single patient file, ensuring cohesive clinical oversight."
    },
    {
      icon: <Stethoscope className="w-5 h-5 text-mint" />,
      title: "Complete Specialties",
      text: "General, cosmetic, restorative, and specialized dentistry managed in one unified facility."
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: AI Generated Doctor Image */}
          <div className="lg:col-span-5 relative">
            <div className="absolute top-4 left-4 w-full h-full border-2 border-mint rounded-2xl -z-10 translate-x-1 translate-y-1 hidden lg:block" />
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-100 bg-slate-100 aspect-square">
              <img
                src="/images/dental_doctor.png"
                alt="Dr. Joe - Lead Clinical Dentist"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Minimal doctor badge */}
            <div className="absolute top-6 right-6 bg-primary text-white py-1.5 px-3 rounded-full text-xs font-semibold tracking-wide shadow-md">
              Lead Dentist
            </div>
          </div>

          {/* Right Column: Copy & Core Values */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-2">
              <h2 className="text-xs uppercase tracking-widest text-mint font-semibold">About Our Clinic</h2>
              <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 tracking-tight">
                Streamlining Rawalpindi's Dental Care
              </h3>
            </div>
            
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Dental Clinic was founded with a clear objective: to make dental treatments comfortable, integrated, and completely stress-free. We believe that caring for your teeth shouldn't involve traveling to different offices, handling separate bills, or explaining your dental history repeatedly to different dentists.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              By centralizing all records and general-to-specialized treatments under one roof in Rawalpindi, we keep your complete dental file synchronized. This direct coordination prevents miscommunication, saves valuable travel time, and ensures a seamless experience for every member of your family.
            </p>

            {/* Value Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
              {highlights.map((h, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
                    {h.icon}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-slate-900 text-sm sm:text-base">{h.title}</h4>
                    <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-normal">{h.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
