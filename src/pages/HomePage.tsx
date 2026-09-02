import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight, Sparkles, UtensilsCrossed, Calendar, CheckCircle2, ChevronRight, ShoppingBag } from 'lucide-react';
import { BUSINESS_INFO, MENU_DATA, MenuItem } from '../data/menu';
import { OrderModal } from '../components/OrderModal';

export const HomePage: React.FC = () => {
  const [selectedThaliForOrder, setSelectedThaliForOrder] = useState<MenuItem | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  // Extract active Thalis from MENU_DATA
  const lunchThaliCategory = MENU_DATA.find((c) => c.id === 'lunch-thali');
  const activeThalis = lunchThaliCategory ? lunchThaliCategory.items : [];

  const handleOrderThali = (thali: MenuItem) => {
    setSelectedThaliForOrder(thali);
    setIsOrderModalOpen(true);
  };

  const signatureDishes = [
    {
      name: "Chingudi Rassa",
      price: "₹480",
      category: "Seafood Special",
      description: "River prawns cooked in rich traditional Odia gravy with roasted spices.",
      image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Mutton Aloo Jhola",
      price: "₹440",
      category: "Non-Veg",
      description: "Succulent mutton (5pc) simmered in rustic spiced thin potato gravy.",
      image: "https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Veg Pakhala Pasara",
      price: "₹350",
      category: "Pakhala Special",
      description: "Cooling spiced Dahi Pakhala served with traditional sides & chutneys.",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Chhena Poda",
      price: "₹100",
      category: "Dessert",
      description: "Odisha's world-famous burnt cottage cheese dessert caramelized to perfection.",
      image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const featuredCategories = [
    {
      title: "Odia Thali",
      desc: "Complete balanced platter served with Bhata, Dalma, Tarkari, Saga, and Sweets.",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
      link: "/menu?category=Lunch Thalis"
    },
    {
      title: "Seafood",
      desc: "Fresh Rohi, Pohala, Mahurali fish & prawns cooked in traditional Besara & Ambula.",
      image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80",
      link: "/menu?category=Non-Veg"
    },
    {
      title: "Pakhala",
      desc: "Refreshing fermented Dahi Pakhala accompanied by roasted Badi, Bhaja & chutneys.",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
      link: "/menu?category=Pakhala Special"
    },
    {
      title: "Traditional Specials",
      desc: "Patra Poda delicacies wrapped in banana leaf, Posta Bara, and festival Pithas.",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80",
      link: "/menu?category=Atithi Devo Bhaba Special Dish Veg"
    }
  ];

  return (
    <div className="min-h-screen bg-brand-cream">
      
      {/* SECTION 1 — HERO */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-brand-dark overflow-hidden pt-24 pb-16">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=2000&q=85"
            alt="Authentic Odia Food Feast"
            className="w-full h-full object-cover object-center opacity-40 scale-105 transition-transform duration-10000 hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-black/60" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white space-y-6">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-maroon/80 border border-brand-gold/50 backdrop-blur-md text-brand-gold text-xs sm:text-sm tracking-widest uppercase font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TASTE OF ODISHA</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-tight">
            Authentic Flavours <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-brand-gold to-amber-400">
              of Odisha
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-stone-200 font-light leading-relaxed">
            Experience the rich flavours of Odisha with traditional Odia cuisine, seafood and regional favourites served with warmth in Gurgaon.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/menu"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-brand-maroon hover:bg-brand-maroon-light text-white font-medium text-base px-8 py-4 rounded-full border border-brand-gold/50 shadow-xl transition-all hover:scale-105"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-5 h-5 text-brand-gold" />
            </Link>

            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 text-white font-medium text-base px-8 py-4 rounded-full border border-white/30 backdrop-blur-md transition-all hover:scale-105"
            >
              <Phone className="w-5 h-5 text-brand-gold" />
              <span>Call to Order: {BUSINESS_INFO.phoneFormatted}</span>
            </a>
          </div>

          <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto border-t border-white/10 text-stone-300 text-xs sm:text-sm">
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0" />
              <span>100% Authentic Odia Spices</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Fresh Coastal Seafood</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Traditional Dahi Pakhala</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Catering & Party Orders</span>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2 — FEATURED FOOD CATEGORIES */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-brand-terracotta text-xs font-bold uppercase tracking-widest">
            Culinary Traditions
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark mt-2 mb-4">
            Flavours That Tell a Story
          </h2>
          <p className="text-stone-600 leading-relaxed text-sm sm:text-base">
            Taste of Odisha celebrates the heritage of eastern India — from raw mango (Ambula) curries to mustard (Besara) preparations and char-baked Patra Poda wrapped in banana leaf.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {featuredCategories.map((cat, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-2xl overflow-hidden border border-brand-cream-muted shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                <span className="absolute top-4 left-4 bg-brand-maroon/90 text-brand-gold text-xs font-semibold px-3 py-1 rounded-full border border-brand-gold/30">
                  {cat.title}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-brand-dark group-hover:text-brand-maroon transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-stone-600 text-xs sm:text-sm mt-2 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>

                <Link
                  to={cat.link}
                  className="inline-flex items-center gap-2 text-xs font-bold text-brand-maroon group-hover:text-brand-terracotta transition-colors pt-2"
                >
                  <span>Explore {cat.title}</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3 — SIGNATURE FAVORITES */}
      <section className="py-20 bg-brand-cream-dark/60 border-y border-brand-cream-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-brand-terracotta text-xs font-bold uppercase tracking-widest">
                Chef Recommended
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark mt-1">
                Signature Favourites
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-brand-maroon hover:text-brand-maroon-dark font-semibold text-sm group"
            >
              <span>View Full Menu</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {signatureDishes.map((dish, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-amber-900/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 rounded-xl overflow-hidden mb-4">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2 right-2 bg-brand-dark/90 text-white text-xs font-bold px-2.5 py-1 rounded-md border border-amber-400/40">
                      {dish.price}
                    </span>
                  </div>

                  <span className="text-[10px] uppercase font-bold text-brand-terracotta tracking-wider">
                    {dish.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-brand-dark mt-1">
                    {dish.name}
                  </h3>
                  <p className="text-stone-600 text-xs mt-2 leading-relaxed">
                    {dish.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-brand-maroon">{dish.price}</span>
                  <Link
                    to="/menu"
                    className="text-xs bg-brand-cream hover:bg-brand-cream-muted text-brand-dark font-medium px-3 py-1.5 rounded-lg transition-colors"
                  >
                    View in Menu
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — THALI SECTION WITH ORDER NOW BUTTON FOR EVERY ACTIVE THALI */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-brand-terracotta text-xs font-bold uppercase tracking-widest">
            Complete Meal Platters
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark mt-2 mb-4">
            Traditional Odia Thalis
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Prepared fresh daily for lunch and dinner. Every active thali includes rice, dalma, authentic gravies, and delicious accompaniments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeThalis.map((thali) => (
            <div
              key={thali.id}
              className="bg-white rounded-2xl overflow-hidden border border-amber-900/10 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={thali.image}
                    alt={thali.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full text-white ${
                      thali.isVeg ? 'bg-emerald-700' : 'bg-red-700'
                    }`}>
                      {thali.isVeg ? 'Veg Thali' : 'Non-Veg Thali'}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                    <h3 className="font-serif text-xl font-bold drop-shadow-md">
                      {thali.name}
                    </h3>
                    <span className="text-lg font-bold text-brand-gold bg-brand-maroon/90 px-3 py-1 rounded-lg border border-brand-gold/40">
                      ₹{thali.price}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  {thali.note && (
                    <span className="inline-block text-[11px] font-semibold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-md mb-3">
                      ★ {thali.note}
                    </span>
                  )}

                  <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">
                    Included in this Thali:
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {thali.itemsIncluded?.map((item, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-brand-cream text-stone-700 px-2.5 py-1 rounded-md border border-stone-200/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* ORDER NOW BUTTON FOR EVERY ACTIVE THALI */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => handleOrderThali(thali)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-maroon hover:bg-brand-maroon-dark text-white font-bold text-sm py-3 rounded-xl shadow transition-transform hover:scale-[1.02]"
                >
                  <ShoppingBag className="w-4 h-4 text-brand-gold" />
                  <span>ORDER NOW (₹{thali.price})</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/menu"
            className="inline-flex items-center gap-3 bg-brand-cream-dark hover:bg-brand-cream-muted text-brand-dark font-semibold px-8 py-3.5 rounded-full border border-amber-900/20 transition-all hover:scale-105"
          >
            <span>Explore All Thali Options in Menu</span>
            <ArrowRight className="w-4 h-4 text-brand-maroon" />
          </Link>
        </div>
      </section>

      {/* SECTION 5 — CATERING PROMO BANNER */}
      <section className="py-16 bg-brand-dark text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-r from-brand-maroon/90 to-brand-dark p-8 sm:p-12 rounded-3xl border border-brand-gold/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 text-center md:text-left max-w-2xl">
              <span className="inline-flex items-center gap-2 text-brand-gold text-xs font-bold uppercase tracking-widest bg-black/30 px-3 py-1 rounded-full border border-brand-gold/30">
                <Calendar className="w-3.5 h-3.5" />
                Events & Celebrations
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                We Accept Catering & Party Orders
              </h2>
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                Planning a family gathering, corporate lunch, or celebration? Bring authentic Odia flavours, thali counters, and coastal seafood to your venue.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
              <Link
                to="/catering"
                className="inline-flex items-center justify-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-dark font-bold text-sm px-7 py-3.5 rounded-full shadow-lg transition-transform hover:scale-105"
              >
                <span>Request Catering Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium text-sm px-6 py-3.5 rounded-full border border-white/20 transition-all"
              >
                <Phone className="w-4 h-4 text-brand-gold" />
                <span>Call {BUSINESS_INFO.phoneFormatted}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — FINAL CTA */}
      <section className="py-20 text-center max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-8 sm:p-14 border border-brand-cream-muted shadow-lg space-y-6">
          <UtensilsCrossed className="w-12 h-12 text-brand-maroon mx-auto" />
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark">
            Bring the Taste of Odisha to Your Table
          </h2>
          <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Explore our menu featuring all traditional preparations or get in touch for catering and party orders.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/menu"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-maroon hover:bg-brand-maroon-dark text-white font-semibold px-8 py-3.5 rounded-full shadow-md transition-transform hover:scale-105"
            >
              <span>View Full Menu</span>
              <ArrowRight className="w-4 h-4 text-brand-gold" />
            </Link>
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-cream hover:bg-brand-cream-muted text-brand-dark font-semibold px-8 py-3.5 rounded-full border border-stone-300 transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-maroon" />
              <span>Call {BUSINESS_INFO.phoneFormatted}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Global Order Modal */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        initialItem={selectedThaliForOrder}
      />

    </div>
  );
};
