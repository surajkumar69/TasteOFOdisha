import React, { useState } from 'react';
import { X, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menu';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    inquiryType: 'General Inquiry',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({ name: '', phone: '', email: '', inquiryType: 'General Inquiry', message: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-amber-900/20 overflow-hidden my-6">
        
        {/* Header */}
        <div className="bg-brand-dark text-white p-5 sm:p-6 flex items-center justify-between border-b border-brand-maroon/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-maroon text-brand-gold flex items-center justify-center border border-brand-gold/40">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold tracking-tight text-white">
                Send an Inquiry
              </h2>
              <span className="text-xs text-amber-200/90 font-medium">
                Taste of Odisha • Gurgaon
              </span>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="p-2 rounded-full text-stone-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close inquiry modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-300 shadow">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-brand-dark">
                Inquiry Received!
              </h3>
              <p className="text-stone-600 text-sm max-w-sm mx-auto leading-relaxed">
                Thank you, <strong>{formData.name}</strong>. Our team will review your inquiry regarding <strong>{formData.inquiryType}</strong> and get back to you at <strong>{formData.phone}</strong>.
              </p>
              <button
                onClick={handleReset}
                className="mt-4 bg-brand-maroon text-white font-bold text-xs px-6 py-3 rounded-full hover:bg-brand-maroon-dark transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Mohanty"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9873111345"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Inquiry Type
                </label>
                <select
                  value={formData.inquiryType}
                  onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Catering">Catering</option>
                  <option value="Party Order">Party Order</option>
                  <option value="Bulk Order">Bulk Order</option>
                  <option value="Delivery Inquiry">Delivery Inquiry</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Message / Details
                </label>
                <textarea
                  rows={3}
                  placeholder="Enter details about your inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-maroon hover:bg-brand-maroon-dark text-white font-bold text-sm py-3.5 rounded-xl shadow transition-transform hover:scale-[1.01]"
              >
                <Send className="w-4 h-4 text-brand-gold" />
                <span>Send Inquiry</span>
              </button>

              <p className="text-[11px] text-stone-400 text-center">
                Need urgent assistance? Call us at <strong>{BUSINESS_INFO.phoneFormatted}</strong>.
              </p>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
