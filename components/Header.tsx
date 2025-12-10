import React, { useState, useEffect } from 'react';
import { Settings, Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-mech-900/90 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="bg-mech-accent p-1.5 rounded-lg">
            <Settings className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">MECH.CAPITAL</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <button onClick={() => scrollToSection('problem')} className="hover:text-white transition-colors">Проблема</button>
          <button onClick={() => scrollToSection('solution')} className="hover:text-white transition-colors">Рішення</button>
          <button onClick={() => scrollToSection('traction')} className="hover:text-white transition-colors">Результати</button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="px-5 py-2.5 bg-white text-black hover:bg-gray-200 rounded-full transition-all font-bold"
          >
            Invest Now
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-mech-900 border-b border-white/10 p-6 flex flex-col gap-4">
          <button onClick={() => scrollToSection('problem')} className="text-left py-2 hover:text-mech-accent">Проблема</button>
          <button onClick={() => scrollToSection('solution')} className="text-left py-2 hover:text-mech-accent">Рішення</button>
          <button onClick={() => scrollToSection('traction')} className="text-left py-2 hover:text-mech-accent">Результати</button>
          <button onClick={() => scrollToSection('contact')} className="text-left py-2 text-mech-accent font-bold">Invest Now</button>
        </div>
      )}
    </header>
  );
};

export default Header;