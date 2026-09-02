import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu as MenuIcon, X, Utensils, ShoppingBag, HelpCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menu';
import { OrderModal } from './OrderModal';
import { InquiryModal } from './InquiryModal';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About Us', path: '/about' },
    { name: 'Catering', path: '/catering' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-brand-dark/95 backdrop-blur-md text-white py-3 shadow-xl border-b border-brand-maroon/30' 
          : 'bg-gradient-to-b from-black/80 via-black/50 to-transparent text-white py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo Area */}
            <Link to="/" className="flex items-center gap-3 group focus:outline-none rounded-lg p-1">
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-brand-gold bg-brand-maroon flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                <img 
                  src="/logo.jpeg" 
                  alt="Taste of Odisha Logo" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const fallback = e.currentTarget.parentElement?.querySelector('.fallback-logo');
                    if (fallback) fallback.classList.remove('hidden');
                  }}
                />
                <div className="fallback-logo hidden flex flex-col items-center justify-center text-white">
                  <Utensils className="w-5 h-5 text-brand-gold" />
                  <span className="text-[9px] font-bold tracking-tighter">TOO</span>
                </div>
              </div>

              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-white group-hover:text-brand-gold transition-colors">
                  Taste of Odisha
                </span>
                <span className="text-[10px] sm:text-xs text-amber-200/90 tracking-widest uppercase font-medium">
                  Gurgaon • Authentic Odia
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-sm font-medium transition-colors hover:text-brand-gold relative py-1 ${
                      isActive ? 'text-brand-gold font-semibold' : 'text-stone-200'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold rounded-full" />
                    )}
                  </Link>
                );
              })}

              {/* Inquiry Trigger */}
              <button
                onClick={() => setIsInquiryModalOpen(true)}
                className="text-xs font-semibold text-stone-200 hover:text-brand-gold flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full border border-white/20 transition-all hover:bg-white/20"
              >
                <HelpCircle className="w-3.5 h-3.5 text-brand-gold" />
                <span>Inquiry</span>
              </button>
            </nav>

            {/* Call / Order Now Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={() => setIsOrderModalOpen(true)}
                className="flex items-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-dark text-xs font-bold px-4 py-2.5 rounded-full shadow-md transition-all hover:scale-105"
              >
                <ShoppingBag className="w-4 h-4 text-brand-dark" />
                <span>Order Now</span>
              </button>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="flex items-center gap-2 bg-brand-maroon hover:bg-brand-maroon-light text-white text-xs font-medium px-4 py-2.5 rounded-full border border-brand-gold/40 shadow-md transition-all hover:scale-105"
              >
                <Phone className="w-3.5 h-3.5 text-brand-gold" />
                <span>{BUSINESS_INFO.phoneFormatted}</span>
              </a>
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => setIsOrderModalOpen(true)}
                className="p-2 bg-brand-gold text-brand-dark rounded-full shadow-sm font-bold text-xs flex items-center gap-1 px-3"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order</span>
              </button>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="p-2.5 bg-brand-maroon/90 text-brand-gold rounded-full border border-brand-gold/30"
                aria-label="Call Restaurant"
              >
                <Phone className="w-4 h-4" />
              </a>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-white hover:text-brand-gold focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-brand-dark/98 backdrop-blur-xl border-b border-brand-maroon/40 shadow-2xl transition-all">
            <div className="px-5 pt-4 pb-6 space-y-3">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                      isActive 
                        ? 'bg-brand-maroon text-brand-gold font-semibold border-l-4 border-brand-gold' 
                        : 'text-stone-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-white/10 space-y-3">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsOrderModalOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-brand-gold text-brand-dark font-bold py-3 rounded-lg text-center"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Order Online Now</span>
                </button>

                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsInquiryModalOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-white/10 text-white font-semibold py-3 rounded-lg border border-white/20 text-center text-sm"
                >
                  <HelpCircle className="w-4 h-4 text-brand-gold" />
                  <span>Send an Inquiry</span>
                </button>

                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center justify-center gap-2 bg-brand-maroon text-white font-medium py-3 rounded-lg border border-brand-gold/40 text-center text-sm"
                >
                  <Phone className="w-4 h-4 text-brand-gold" />
                  <span>Call {BUSINESS_INFO.phoneFormatted}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Modals */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />

      <InquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
      />
    </>
  );
};
