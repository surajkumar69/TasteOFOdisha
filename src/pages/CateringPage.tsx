import React, { useState } from 'react';
import { Phone, Mail, Send, CheckCircle2, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menu';

export const CateringPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventDate: '',
    guestCount: '',
    eventType: 'Family Gathering',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-brand-cream pt-24 pb-20">
      
      {/* Header Banner */}
      <div className="bg-brand-dark text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-brand-maroon/40 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-maroon text-brand-gold text-xs font-semibold uppercase tracking-widest border border-brand-gold/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>We Accept Catering & Party Orders</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Catering & Party Orders
          </h1>

          <p className="max-w-2xl mx-auto text-stone-300 text-sm sm:text-base font-light leading-relaxed">
            Planning a gathering? Bring the authentic flavours of Odisha to your celebration. From traditional thali counters to custom coastal seafood feasts.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="space-y-4">
              <span className="text-brand-terracotta text-xs font-bold uppercase tracking-widest">
                Tailored Event Feasts
              </span>
              <h2 className="font-serif text-3xl font-bold text-brand-dark leading-snug">
                Authentic Odia Thali Counters & Live Seafood
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                Whether it is an intimate family dinner, puja bhog, wedding reception, or corporate lunch, we bring authentic Odia taste with flawless service.
              </p>
            </div>

            {/* Quick Contact Box */}
            <div className="bg-white rounded-2xl p-6 border border-amber-900/10 shadow-sm space-y-4">
              <h3 className="font-serif text-lg font-bold text-brand-dark border-b border-stone-100 pb-2">
                Direct Catering Hotline
              </h3>
              
              <div className="space-y-3">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-brand-cream hover:bg-brand-cream-muted transition-colors text-brand-maroon font-bold text-base"
                >
                  <div className="w-9 h-9 rounded-full bg-brand-maroon text-brand-gold flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>Call: {BUSINESS_INFO.phoneFormatted}</span>
                </a>

                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-brand-cream hover:bg-brand-cream-muted transition-colors text-stone-700 font-medium text-sm"
                >
                  <div className="w-9 h-9 rounded-full bg-brand-dark text-stone-300 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="truncate">{BUSINESS_INFO.email}</span>
                </a>
              </div>
            </div>

            {/* Catering Services Grid */}
            <div className="space-y-3">
              <h3 className="font-serif text-base font-bold text-brand-dark">
                What We Offer:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-white rounded-xl border border-stone-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Live Thali Live Counters</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-stone-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Fresh Seafood Specials</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-stone-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Pakhala Pasara Counter</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-stone-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Traditional Sweets & Pitha</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-amber-900/10 shadow-xl">
              
              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-brand-dark">
                    Catering Enquiry Received!
                  </h3>
                  <p className="text-stone-600 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.name}</strong>. Our catering team will contact you shortly at <strong>{formData.phone}</strong> to discuss your menu and requirements.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        eventDate: '',
                        guestCount: '',
                        eventType: 'Family Gathering',
                        message: ''
                      });
                    }}
                    className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-brand-maroon hover:underline"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-brand-dark">
                      Send a Catering Enquiry
                    </h3>
                    <p className="text-stone-500 text-xs mt-1">
                      Fill in your event details below and we will get back to you with custom menu options.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ramesh Mohanty"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9876543210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                      />
                    </div>

                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                      />
                    </div>

                    {/* Event Type */}
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1.5">
                        Event Type
                      </label>
                      <select
                        value={formData.eventType}
                        onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                      >
                        <option value="Family Gathering">Family Gathering</option>
                        <option value="Birthday / Anniversary">Birthday / Anniversary</option>
                        <option value="Corporate Lunch">Corporate Lunch</option>
                        <option value="Puja / Festival Feast">Puja / Festival Feast</option>
                        <option value="Wedding / Reception">Wedding / Reception</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Event Date */}
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1.5">
                        Event Date
                      </label>
                      <input
                        type="date"
                        value={formData.eventDate}
                        onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                      />
                    </div>

                    {/* Number of Guests */}
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1.5">
                        Expected Number of Guests
                      </label>
                      <input
                        type="number"
                        placeholder="e.g. 50"
                        value={formData.guestCount}
                        onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                      />
                    </div>

                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1.5">
                      Additional Message or Menu Preferences
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Specify dish preferences (e.g. Mutton Thali counter, Dahi Pakhala, Seafood specials)..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-brand-maroon hover:bg-brand-maroon-dark text-white font-bold text-base py-4 rounded-xl shadow-lg transition-transform hover:scale-[1.01]"
                  >
                    <Send className="w-5 h-5 text-brand-gold" />
                    <span>Send Catering Enquiry</span>
                  </button>

                  <p className="text-[11px] text-stone-400 text-center">
                    Prefer direct call? Contact our manager at <strong>{BUSINESS_INFO.phone}</strong>.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
