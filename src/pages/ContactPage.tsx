import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, ExternalLink, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menu';

export const ContactPage: React.FC = () => {
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.address.full)}`;
  const whatsappUrl = `https://wa.me/91${BUSINESS_INFO.phone}?text=${encodeURIComponent(BUSINESS_INFO.whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-brand-cream pt-24 pb-20">
      
      {/* Header Banner */}
      <div className="bg-brand-dark text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-brand-maroon/40 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Contact & Location
          </h1>
          <p className="max-w-xl mx-auto text-stone-300 text-sm sm:text-base font-light leading-relaxed">
            Visit Taste of Odisha in Sector 12, Gurgaon or get in touch for takeaways, table reservations, and catering inquiries.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Direct Action Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white rounded-3xl p-8 border border-amber-900/10 shadow-md space-y-6">
              
              <h2 className="font-serif text-2xl font-bold text-brand-dark border-b border-stone-100 pb-3">
                Reach Us Directly
              </h2>

              <div className="space-y-6">
                
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-maroon/10 text-brand-maroon flex items-center justify-center shrink-0 mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase font-bold text-stone-400 tracking-wider">
                      Address
                    </h3>
                    <p className="text-sm font-bold text-brand-dark mt-0.5">
                      Taste of Odisha
                    </p>
                    <p className="text-sm text-stone-600 leading-snug mt-1">
                      {BUSINESS_INFO.address.line1},<br />
                      {BUSINESS_INFO.address.line2},<br />
                      {BUSINESS_INFO.address.city} - {BUSINESS_INFO.address.pincode}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-maroon/10 text-brand-maroon flex items-center justify-center shrink-0 mt-1">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase font-bold text-stone-400 tracking-wider">
                      Phone Number
                    </h3>
                    <a
                      href={`tel:${BUSINESS_INFO.phone}`}
                      className="text-base font-bold text-brand-maroon hover:underline block mt-0.5"
                    >
                      {BUSINESS_INFO.phoneFormatted}
                    </a>
                    <span className="text-xs text-stone-500">Call for orders & takeaways</span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-maroon/10 text-brand-maroon flex items-center justify-center shrink-0 mt-1">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase font-bold text-stone-400 tracking-wider">
                      Email Address
                    </h3>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-sm font-bold text-brand-dark hover:text-brand-maroon transition-colors block mt-0.5 break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="inline-flex items-center justify-center gap-2 bg-brand-maroon hover:bg-brand-maroon-dark text-white font-bold text-xs py-3 rounded-xl shadow transition-transform hover:scale-[1.02]"
                >
                  <Phone className="w-4 h-4 text-brand-gold" />
                  <span>Call Now</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 rounded-xl shadow transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

            </div>

          </div>

          {/* Map Area */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-900/10 shadow-md space-y-6">
              
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-brand-dark">
                    Location & Directions
                  </h2>
                  <p className="text-xs text-stone-500">
                    Located on New Mata Road, Sector 12, Gurgaon
                  </p>
                </div>

                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brand-cream hover:bg-brand-cream-muted text-brand-maroon font-bold text-xs px-4 py-2 rounded-xl border border-stone-300 transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Map Placeholder Frame */}
              <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden border border-stone-200 bg-brand-cream flex flex-col items-center justify-center text-center p-6 space-y-4">
                
                <div className="w-16 h-16 rounded-full bg-brand-maroon text-brand-gold flex items-center justify-center shadow-lg animate-bounce">
                  <MapPin className="w-8 h-8" />
                </div>

                <div className="max-w-md space-y-1">
                  <h3 className="font-serif text-xl font-bold text-brand-dark">
                    Taste of Odisha
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {BUSINESS_INFO.address.full}
                  </p>
                </div>

                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brand-maroon text-white font-bold text-xs px-6 py-3 rounded-full shadow hover:bg-brand-maroon-dark transition-all"
                >
                  <span>Get Driving Directions</span>
                  <ExternalLink className="w-4 h-4 text-brand-gold" />
                </a>

              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
