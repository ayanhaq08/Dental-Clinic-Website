export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-slate-350 border-t border-primary-dark pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-primary-dark/60 text-left">
          
          {/* Logo and Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-mint flex items-center justify-center text-primary font-bold">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2Z" />
                  <path d="M12 6v12M6 12h12" />
                </svg>
              </div>
              <div>
                <span className="text-lg font-heading font-extrabold text-white tracking-tight block leading-none">Dr. Zoha</span>
                <span className="text-[10px] font-sans font-semibold text-mint uppercase tracking-wider block mt-0.5">Dental Clinic</span>
              </div>
            </div>
            
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Providing Rawalpindi families with premium, centralized dental treatments under a single medical file. Consistent care, modern diagnostics, and zero office-hopping.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#home" className="text-slate-400 hover:text-mint transition-colors">Home</a>
              </li>
              <li>
                <a href="#why-us" className="text-slate-400 hover:text-mint transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#services" className="text-slate-400 hover:text-mint transition-colors">Our Treatments</a>
              </li>
              <li>
                <a href="#about" className="text-slate-400 hover:text-mint transition-colors">About Clinic</a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-mint transition-colors">Contact Details</a>
              </li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">Opening Schedule</h4>
            <div className="space-y-2 text-xs sm:text-sm">
              <p className="flex justify-between items-center text-slate-400">
                <span>Opening Hours:</span>
                <span className="text-white font-medium">10:00 AM - 2:00 PM</span>
              </p>
              <div className="pt-2 text-slate-400 leading-relaxed text-xs">
                <span className="block text-white font-semibold text-xs mb-1">Rawalpindi Address:</span>
                 Pakistan
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {currentYear} Dental Clinic. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="tel:03377850000" className="hover:text-mint transition-colors">Call Direct</a>
            <span>•</span>
            <a href="https://wa.me/00000000000" target="_blank" rel="noopener noreferrer" className="hover:text-mint transition-colors">WhatsApp Desk</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
