import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Heart, ShieldCheck, Flame, ArrowRight, Sparkles } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-cream pt-24 pb-20">
      
      {/* Hero Banner */}
      <div className="bg-brand-dark text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-brand-maroon/40 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-maroon text-brand-gold text-xs font-semibold uppercase tracking-widest border border-brand-gold/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Culinary Philosophy</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
            About Taste of Odisha
          </h1>

          <p className="max-w-2xl mx-auto text-stone-300 text-sm sm:text-base font-light leading-relaxed">
            Preserving the sacred flavors, authentic spice blends, and warmth of Odia hospitality right here in Gurgaon.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <span className="text-brand-terracotta text-xs font-bold uppercase tracking-widest">
              Authentic Odia Traditions
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark leading-snug">
              Celebrating the Culinary Heritage of Eastern India
            </h2>

            <p className="text-stone-700 leading-relaxed text-sm sm:text-base">
              At Taste of Odisha, food is more than nourishment — it is an offering of warmth and culture. Inspired by centuries-old temple culinary traditions (Mahaprasad style) and rustic coastal home kitchens, our kitchen brings genuine Odia recipes to life.
            </p>

            <p className="text-stone-700 leading-relaxed text-sm sm:text-base">
              From raw sun-dried mangoes (<strong className="text-brand-maroon">Ambula</strong>) and stone-ground mustard paste (<strong className="text-brand-maroon">Besara</strong>) to char-baked Patra Poda wrapped in banana leaves, every dish honors traditional Odia cooking methods.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 text-xs font-semibold text-brand-dark">
              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-white border border-amber-900/10">
                <Flame className="w-4 h-4 text-brand-terracotta" />
                <span>Wood-Fire Style Slow Cooking</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-white border border-amber-900/10">
                <Utensils className="w-4 h-4 text-brand-terracotta" />
                <span>Fresh Coastal Seafood</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative h-96 sm:h-[450px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80"
                alt="Odia Feast Platter"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white p-4 rounded-xl bg-black/40 backdrop-blur-md border border-white/20">
                <span className="font-serif text-lg font-bold block text-amber-200">
                  "Atithi Devo Bhaba"
                </span>
                <span className="text-xs text-stone-200">
                  The guest is equivalent to God — the core ethos of Odia hospitality.
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Pillars / Values Grid */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-amber-900/10 shadow-md">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-dark">
              What Defines Our Kitchen
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm mt-2">
              Simple, wholesome, and unapologetically authentic Odia flavors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-brand-cream border border-stone-200 space-y-3">
              <ShieldCheck className="w-8 h-8 text-brand-maroon" />
              <h3 className="font-serif text-lg font-bold text-brand-dark">Authentic Ingredients</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                We source regional spices, Badi, Ambula, mustard, and rice varieties like Nali Chaula to maintain genuine regional taste profiles.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-brand-cream border border-stone-200 space-y-3">
              <Utensils className="w-8 h-8 text-brand-maroon" />
              <h3 className="font-serif text-lg font-bold text-brand-dark">Fresh Coastal Seafood</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                From fresh Rohi and Pohala fish to river prawns (Chingudi) and seasonal Chilika crabs, seafood is prepared daily.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-brand-cream border border-stone-200 space-y-3">
              <Heart className="w-8 h-8 text-brand-maroon" />
              <h3 className="font-serif text-lg font-bold text-brand-dark">Home-Style Thalis</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Balanced multi-course thali platters cooked with minimal artificial additives, honoring healthy home-cooked Odia meals.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Box */}
        <div className="bg-brand-maroon text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 border border-brand-gold/30">
          <h2 className="font-serif text-3xl font-bold">Experience the Warmth of Odisha</h2>
          <p className="text-stone-200 text-sm max-w-xl mx-auto">
            Visit our restaurant in Sector 12, Gurgaon, or order online to taste authentic thalis and traditional seafood.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-dark font-bold text-sm px-8 py-3.5 rounded-full transition-transform hover:scale-105"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium text-sm px-8 py-3.5 rounded-full border border-white/30"
            >
              <span>Visit Us</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
