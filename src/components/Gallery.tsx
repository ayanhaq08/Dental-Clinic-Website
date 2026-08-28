import { ZoomIn } from 'lucide-react';

export default function Gallery() {
  const images = [
    {
      src: "/images/dental_hero.png",
      alt: "State of the Art Treatment Room",
      title: "Advanced Care Suite",
      description: "Equipped with high-definition digital screens, ergonomic chairs, and sterile medical setups."
    },
    {
      src: "/images/dental_lobby.png",
      alt: "Clinic Lobby and Waiting Area",
      title: "Patient Reception & Lobby",
      description: "A calming, warm interior designed with minimal clean elements to put you at ease."
    },
    {
      src: "/images/dental_doctor.png",
      alt: "Dentist Consultations",
      title: "Expert Consultations",
      description: "Dedicated consulting space to explain centralized records and custom dental plans."
    }
  ];

  return (
    <section id="gallery" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-mint font-semibold">Clinic Showcase</h2>
          <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 tracking-tight">
            Step Inside Clinic
          </h3>
          <p className="text-slate-500 text-sm sm:text-base">
            Take a virtual tour of our modern facilities located in Rawalpindi. We maintain strict hygiene protocols and a stress-free environment.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {images.map((img, idx) => (
            <div 
              key={idx} 
              className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white border border-slate-100"
            >
              {/* Image Container with Zoom Effect */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {/* Visual Overlay on Hover */}
                <div className="absolute inset-0 bg-primary/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Text Description */}
              <div className="p-6 text-left space-y-2">
                <h4 className="font-heading font-bold text-slate-900 text-lg leading-tight group-hover:text-primary transition-colors">
                  {img.title}
                </h4>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {img.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
