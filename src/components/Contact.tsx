import { useState } from 'react';
import { MapPin, Phone, MessageSquare, Clock, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Checkup/Examination',
    notes: ''
  });

  const services = [
    "Checkup/Examination",
    "Digital x-rays",
    "Scaling & Polishing",
    "Teeth Whitening",
    "Tooth Colored Fillings",
    "Root Canal Treatment",
    "Extractions",
    "Veneers",
    "Smile makeover",
    "Crowns & Bridges",
    "Full & Partial dentures",
    "Dental Implants",
    "Orthodontic Treatment"
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedText = `Hi Dental Clinic, I would like to schedule an appointment.\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Treatment:* ${formData.service}${formData.notes ? `\n*Details:* ${formData.notes}` : ''}`;
    const whatsappUrl = `https://wa.me/923309282285?text=${encodeURIComponent(formattedText)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-mint font-semibold">Contact & Location</h2>
          <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 tracking-tight">
            We Are Ready to Welcomes You
          </h3>
          <p className="text-slate-500 text-sm sm:text-base">
            Reach out via phone, book via WhatsApp, or drop by our Rawalpindi clinic for comprehensive dental treatment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Coordinates & Information */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 space-y-6">
              <h4 className="font-heading font-extrabold text-slate-800 text-lg">Clinic Details</h4>
              
              {/* Address */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-bold text-slate-900 text-sm">Clinic Address</span>
                  <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                    Pakistan
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-bold text-slate-900 text-sm">Opening Hours</span>
                  <p className="text-slate-600 text-sm mt-1">
                    Daily: 10:00 AM - 2:00 PM
                  </p>
                </div>
              </div>

              {/* Phone Line */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-bold text-slate-900 text-sm">Call Direct</span>
                  <a href="tel:00000000000" className="text-primary hover:text-primary-dark font-medium text-sm mt-1 block">
                    0321-1234567
                  </a>
                </div>
              </div>

              {/* WhatsApp Business */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-mint/10 flex items-center justify-center text-mint flex-shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-bold text-slate-900 text-sm">WhatsApp Business</span>
                  <a href="https://wa.me/00000000000" target="_blank" rel="noopener noreferrer" className="text-mint hover:text-mint/80 font-medium text-sm mt-1 block">
                    0321-1234567
                  </a>
                </div>
              </div>
            </div>

            {/* Static visual Google Map placeholder */}
            <div className="relative rounded-2xl overflow-hidden shadow-md border border-slate-200 aspect-[16/9] bg-slate-100 flex flex-col justify-end">
              {/* Abstract map layout representation */}
              <div className="absolute inset-0 bg-slate-250 flex items-center justify-center bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]">
                <div className="w-12 h-12 rounded-full bg-primary/20 animate-pulse flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white font-extrabold text-xs shadow-md">
                    Z
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-700 shadow-sm">
                  Rawalpindi
                </div>
              </div>
              
              <a
                href="https://maps.google.com/?q=Alvi+Arcade+Gate+Zulfiqar+Colony+Askari+14+Rawalpindi"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 w-full text-center py-3 bg-primary hover:bg-primary-dark text-white text-xs font-semibold tracking-wide transition-colors"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          {/* Right Column: Appointment Form */}
          <div className="lg:col-span-7 bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-100 shadow-sm text-left">
            <h4 className="font-heading font-extrabold text-slate-800 text-xl mb-2">Request an Appointment</h4>
            <p className="text-slate-500 text-xs sm:text-sm mb-6">
              Fill out this quick form and submit. Your details will compile into a pre-filled WhatsApp message sent straight to our reception desk.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-bold text-slate-700 uppercase tracking-wide">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-250 bg-white text-slate-850 text-sm focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-xs font-bold text-slate-700 uppercase tracking-wide">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 0337-XXXXXXX"
                    className="w-full px-4 py-3 rounded-xl border border-slate-250 bg-white text-slate-850 text-sm focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Service Selection */}
              <div className="space-y-1.5">
                <label htmlFor="service" className="text-xs font-bold text-slate-700 uppercase tracking-wide">Select Treatment</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-250 bg-white text-slate-850 text-sm focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary"
                >
                  {services.map((svc) => (
                    <option key={svc} value={svc}>{svc}</option>
                  ))}
                </select>
              </div>

              {/* Message / Details */}
              <div className="space-y-1.5">
                <label htmlFor="notes" className="text-xs font-bold text-slate-700 uppercase tracking-wide">Additional Details (Optional)</label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Tell us about your dental concern or preferred time..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-250 bg-white text-slate-850 text-sm focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-accent hover:bg-accent-dark text-white font-bold text-sm sm:text-base tracking-wide transition-all shadow-md shadow-accent/20 cursor-pointer hover:shadow-lg hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4" />
                <span>Send WhatsApp Request</span>
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
