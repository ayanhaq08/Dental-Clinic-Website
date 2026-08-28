import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ValueProps from './components/ValueProps';
import Services from './components/Services';
import About from './components/About';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-mint/30">
      {/* Navigation Header */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Value Propositions */}
      <ValueProps />

      {/* Services and Treatments */}
      <Services />

      {/* About Section */}
      <About />

      {/* Gallery Showcase */}
      <Gallery />

      {/* Contact & Map & Booking Form */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
