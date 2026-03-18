import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Technology from './components/Technology';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/80 backdrop-blur-sm ${
          isScrolled ? 'shadow-md' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src="https://static.readdy.ai/image/f443d39fe1449f55afd1ce3b19bfa9c0/b09dcbd85d62a32aa0d31fc2a50627ee.png" 
              alt="모아만의원" 
              className="h-7 md:h-10 w-auto object-contain"
            />
          </div>
          
          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 cursor-pointer"
            aria-label="메뉴 열기"
          >
            <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('services')}
              className="text-sm font-medium transition-colors whitespace-nowrap text-gray-700 hover:text-gray-900 cursor-pointer"
            >
              모발이식센터
            </button>
            <button
              onClick={() => scrollToSection('scalp-care')}
              className="text-sm font-medium transition-colors whitespace-nowrap text-gray-700 hover:text-gray-900 cursor-pointer"
            >
              두피케어센터
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-emerald-600 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-emerald-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              빠른상담
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 bg-white ${
            isMobileMenuOpen ? 'max-h-80 border-t border-gray-100' : 'max-h-0'
          }`}
        >
          <div className="px-6 py-4 flex flex-col gap-4">
            <button
              onClick={() => {
                scrollToSection('services');
                setIsMobileMenuOpen(false);
              }}
              className="text-left text-sm font-medium text-gray-700 hover:text-gray-900 py-2 cursor-pointer"
            >
              모발이식센터
            </button>
            <button
              onClick={() => {
                scrollToSection('scalp-care');
                setIsMobileMenuOpen(false);
              }}
              className="text-left text-sm font-medium text-gray-700 hover:text-gray-900 py-2 cursor-pointer"
            >
              두피케어센터
            </button>
            <button
              onClick={() => {
                scrollToSection('contact');
                setIsMobileMenuOpen(false);
              }}
              className="text-left text-sm font-medium text-gray-700 hover:text-gray-900 py-2 cursor-pointer"
            >
              상담예약
            </button>
            <button
              onClick={() => {
                scrollToSection('contact');
                setIsMobileMenuOpen(false);
              }}
              className="bg-emerald-600 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-emerald-700 transition-colors whitespace-nowrap cursor-pointer text-center"
            >
              빠른상담
            </button>
          </div>
        </div>
      </nav>

      {/* Sections */}
      <Hero onConsultClick={() => scrollToSection('contact')} />
      <About />
      <Technology />
      <Services onConsultClick={() => scrollToSection('contact')} />
      <Testimonials />
      <Contact />
      <Footer scrollToSection={scrollToSection} />
    </div>
  );
}
