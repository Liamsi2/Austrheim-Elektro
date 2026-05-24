import { useState, useEffect } from 'react';
import { Menu, X, Phone, Zap } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent">
              Austrheim Elektro
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('tjenester')} className="text-gray-700 hover:text-blue-600 transition-colors">
              Tjenester
            </button>
            <button onClick={() => scrollToSection('om-oss')} className="text-gray-700 hover:text-blue-600 transition-colors">
              Om oss
            </button>
            <button onClick={() => scrollToSection('prosjekter')} className="text-gray-700 hover:text-blue-600 transition-colors">
              Prosjekter
            </button>
            <button onClick={() => scrollToSection('kontakt')} className="text-gray-700 hover:text-blue-600 transition-colors">
              Kontakt
            </button>
            <a href="tel:+4756162600" className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2.5 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg">
              <Phone className="w-4 h-4" />
              <span>Ring oss</span>
            </a>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-6 space-y-4">
            <button onClick={() => scrollToSection('tjenester')} className="block w-full text-left text-gray-700 hover:text-blue-600 py-2">
              Tjenester
            </button>
            <button onClick={() => scrollToSection('om-oss')} className="block w-full text-left text-gray-700 hover:text-blue-600 py-2">
              Om oss
            </button>
            <button onClick={() => scrollToSection('prosjekter')} className="block w-full text-left text-gray-700 hover:text-blue-600 py-2">
              Prosjekter
            </button>
            <button onClick={() => scrollToSection('kontakt')} className="block w-full text-left text-gray-700 hover:text-blue-600 py-2">
              Kontakt
            </button>
            <a href="tel:+4756162600" className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg">
              <Phone className="w-4 h-4" />
              <span>Ring oss</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
