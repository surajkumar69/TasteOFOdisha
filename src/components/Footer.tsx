import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Utensils, Heart } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menu';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-stone-300 border-t border-brand-maroon/40 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-brand-gold overflow-hidden bg-brand-maroon flex items-center justify-center">
                <img src="/logo.jpeg" alt="Taste of Odisha" className="w-full h-full object-cover" />
              </div>
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                Taste of Odisha
              </span>
            </div>

            <p className="text-sm text-stone-400 leading-relaxed">
              Bringing authentic regional Odia delicacies, traditional thalis, and coastal seafood straight to your table in Gurgaon.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-amber-200/80">
              <Utensils className="w-4 h-4 text-brand-gold" />
              <span>Seafood & Authentic Odia Cuisine</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4 border-b border-brand-gold/30 pb-2 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-brand-gold transition-colors flex items-center gap-2">
                  <span className="text-brand-gold text-xs">▸</span> Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-brand-gold transition-colors flex items-center gap-2">
                  <span className="text-brand-gold text-xs">▸</span> Explore Full Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brand-gold transition-colors flex items-center gap-2">
                  <span className="text-brand-gold text-xs">▸</span> About Our Heritage
                </Link>
              </li>
              <li>
                <Link to="/catering" className="hover:text-brand-gold transition-colors flex items-center gap-2">
                  <span className="text-brand-gold text-xs">▸</span> Catering & Party Orders
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-gold transition-colors flex items-center gap-2">
                  <span className="text-brand-gold text-xs">▸</span> Contact & Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Specialities */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4 border-b border-brand-gold/30 pb-2 inline-block">
              Odia Specialities
            </h3>
            <ul className="space-y-2 text-xs text-stone-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span>Traditional Odia Thali (Veg & Non-Veg)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span>Dahi Pakhala Pasara</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span>Chingudi Rassa & Ambula Besara</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span>Mutton Aloo Jhola & Khasi Mansa</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span>Authentic Chhena Poda & Pitha</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4 border-b border-brand-gold/30 pb-2 inline-block">
              Visit & Contact Us
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <span className="text-stone-300 text-xs sm:text-sm leading-snug">
                  {BUSINESS_INFO.address.full}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-brand-gold transition-colors font-medium">
                  {BUSINESS_INFO.phoneFormatted}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-brand-gold transition-colors text-xs sm:text-sm">
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© {new Date().getFullYear()} Taste of Odisha. All rights reserved.</p>
          <div className="flex items-center gap-1 text-stone-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-brand-maroon fill-brand-maroon inline" />
            <span>for authentic Odia cuisine lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
