import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Utensils, ShoppingBag } from 'lucide-react';
import { MENU_DATA, CategoryGroup, MenuItem } from '../data/menu';
import { OrderModal } from '../components/OrderModal';

export const MenuPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'ALL';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [dietFilter, setDietFilter] = useState<'ALL' | 'VEG' | 'NON_VEG'>('ALL');

  const [selectedItemForOrder, setSelectedItemForOrder] = useState<MenuItem | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const handleOrderClick = (item: MenuItem) => {
    setSelectedItemForOrder(item);
    setIsOrderModalOpen(true);
  };

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  const handleCategoryChange = (catTitle: string) => {
    setSelectedCategory(catTitle);
    if (catTitle === 'ALL') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catTitle);
    }
    setSearchParams(searchParams);
  };

  const filteredGroups = useMemo(() => {
    return MENU_DATA.map((group) => {
      const isGroupSelected = 
        selectedCategory === 'ALL' || 
        group.title.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        group.items.some(i => i.category.toLowerCase() === selectedCategory.toLowerCase());

      if (!isGroupSelected) return null;

      const items = group.items.filter((item) => {
        if (dietFilter === 'VEG' && !item.isVeg) return false;
        if (dietFilter === 'NON_VEG' && item.isVeg) return false;

        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase();
          const matchesName = item.name.toLowerCase().includes(q);
          const matchesCategory = item.category.toLowerCase().includes(q);
          const matchesIncluded = item.itemsIncluded?.some(inc => inc.toLowerCase().includes(q));
          return matchesName || matchesCategory || matchesIncluded;
        }

        return true;
      });

      if (items.length === 0) return null;

      return {
        ...group,
        items
      };
    }).filter(Boolean) as CategoryGroup[];
  }, [searchQuery, selectedCategory, dietFilter]);

  const totalItemsCount = useMemo(() => {
    return filteredGroups.reduce((acc, g) => acc + g.items.length, 0);
  }, [filteredGroups]);

  return (
    <div className="min-h-screen bg-brand-cream pt-24 pb-20">
      
      {/* Menu Header */}
      <div className="bg-brand-dark text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-brand-maroon/40 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-maroon text-brand-gold text-xs font-semibold uppercase tracking-widest border border-brand-gold/30">
            <Utensils className="w-3.5 h-3.5" />
            <span>Authoritative Restaurant Menu</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Our Authentic Odia Menu
          </h1>

          <p className="max-w-2xl mx-auto text-stone-300 text-sm sm:text-base font-light">
            Every item, thali composition, and price is directly extracted from our official menu. Prepared fresh using traditional recipes and spices.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-xl border border-amber-900/10 space-y-4">
          
          <div className="flex flex-col md:flex-row items-center gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search className="w-5 h-5 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search dishes (e.g. Kankada, Mutton, Pakhala, Chingudi, Dalma)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-brand-cream rounded-xl border border-stone-300 text-brand-dark text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-600 font-bold bg-stone-200 rounded-full w-5 h-5 flex items-center justify-center"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Diet Segment Filter Buttons */}
            <div className="flex items-center bg-brand-cream p-1.5 rounded-xl border border-stone-300 w-full md:w-auto shrink-0 justify-center">
              <button
                onClick={() => setDietFilter('ALL')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  dietFilter === 'ALL'
                    ? 'bg-brand-dark text-white shadow-sm'
                    : 'text-stone-600 hover:text-brand-dark'
                }`}
              >
                All Items
              </button>
              <button
                onClick={() => setDietFilter('VEG')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  dietFilter === 'VEG'
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-stone-600 hover:text-emerald-800'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Pure Veg
              </button>
              <button
                onClick={() => setDietFilter('NON_VEG')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  dietFilter === 'NON_VEG'
                    ? 'bg-red-700 text-white shadow-sm'
                    : 'text-stone-600 hover:text-red-800'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-red-400" />
                Non-Veg
              </button>
            </div>

          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-2 scrollbar-none border-t border-stone-100">
            <button
              onClick={() => handleCategoryChange('ALL')}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === 'ALL'
                  ? 'bg-brand-maroon text-brand-gold border border-brand-gold/40 shadow-sm'
                  : 'bg-brand-cream hover:bg-stone-200 text-stone-700'
              }`}
            >
              All Categories ({MENU_DATA.reduce((a, b) => a + b.items.length, 0)})
            </button>

            {MENU_DATA.map((group) => (
              <button
                key={group.id}
                onClick={() => handleCategoryChange(group.title)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory.toLowerCase() === group.title.toLowerCase()
                    ? 'bg-brand-maroon text-brand-gold border border-brand-gold/40 shadow-sm'
                    : 'bg-brand-cream hover:bg-stone-200 text-stone-700'
                }`}
              >
                {group.title} ({group.items.length})
              </button>
            ))}
          </div>

        </div>

        {/* Results Metadata */}
        <div className="py-6 flex items-center justify-between text-xs text-stone-500">
          <span>Showing {totalItemsCount} dish{totalItemsCount === 1 ? '' : 'es'}</span>
          {(searchQuery || selectedCategory !== 'ALL' || dietFilter !== 'ALL') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('ALL');
                setDietFilter('ALL');
                searchParams.delete('category');
                setSearchParams(searchParams);
              }}
              className="text-brand-maroon hover:underline font-semibold"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Menu Items List */}
        {filteredGroups.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-stone-200 my-8 space-y-3">
            <Utensils className="w-10 h-10 text-stone-300 mx-auto" />
            <h3 className="font-serif text-xl font-bold text-brand-dark">No dishes match your search</h3>
            <p className="text-stone-500 text-sm">
              Try adjusting your search keyword or selected category filter.
            </p>
          </div>
        ) : (
          <div className="space-y-14">
            {filteredGroups.map((group) => (
              <section key={group.id} className="space-y-6">
                
                {/* Category Header */}
                <div className="border-b-2 border-brand-maroon/30 pb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-dark flex items-center gap-3">
                      <span>{group.title}</span>
                      <span className="text-xs font-sans font-bold bg-brand-maroon/10 text-brand-maroon px-2.5 py-0.5 rounded-full">
                        {group.items.length} items
                      </span>
                    </h2>
                    {group.subtitle && (
                      <p className="text-xs sm:text-sm text-brand-terracotta font-medium mt-0.5">
                        {group.subtitle}
                      </p>
                    )}
                  </div>
                  {group.description && (
                    <p className="text-xs text-stone-500 max-w-md">
                      {group.description}
                    </p>
                  )}
                </div>

                {/* Items Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-xl p-5 border border-amber-900/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className={`w-3.5 h-3.5 rounded-sm flex items-center justify-center border p-0.5 shrink-0 ${
                                item.isVeg ? 'border-emerald-600' : 'border-red-600'
                              }`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${
                                  item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                                }`} />
                              </span>

                              <h3 className="font-serif text-base sm:text-lg font-bold text-brand-dark leading-snug">
                                {item.name}
                              </h3>
                            </div>

                            {item.note && (
                              <span className="inline-block text-[10px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                                {item.note}
                              </span>
                            )}
                          </div>

                          {/* Price Tag */}
                          <div className="text-right shrink-0">
                            {item.price !== null ? (
                              <span className="font-bold text-base sm:text-lg text-brand-maroon">
                                ₹{item.price}
                              </span>
                            ) : (
                              <span className="text-xs font-bold bg-brand-gold/20 text-amber-900 px-2.5 py-1 rounded-md border border-brand-gold/40">
                                {item.priceLabel || "Board Price"}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Thali Included Items Badges */}
                        {item.itemsIncluded && item.itemsIncluded.length > 0 && (
                          <div className="pt-2">
                            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block mb-1.5">
                              Includes:
                            </span>
                            <div className="flex flex-wrap gap-1">
                              {item.itemsIncluded.map((inc, iIdx) => (
                                <span
                                  key={iIdx}
                                  className="text-[11px] bg-brand-cream text-stone-700 px-2 py-0.5 rounded border border-stone-200"
                                >
                                  {inc}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* ORDER NOW BUTTON FOR THALIS & ITEMS */}
                      <div className="pt-4 mt-3 border-t border-stone-100 flex items-center justify-between">
                        <span className="text-xs font-bold text-stone-500">
                          {item.isThali ? 'Thali Combo' : item.category}
                        </span>

                        <button
                          onClick={() => handleOrderClick(item)}
                          className="inline-flex items-center gap-1.5 bg-brand-maroon hover:bg-brand-maroon-dark text-white font-bold text-xs px-3.5 py-2 rounded-lg shadow-sm transition-transform hover:scale-105"
                        >
                          <ShoppingBag className="w-3.5 h-3.5 text-brand-gold" />
                          <span>ORDER NOW</span>
                        </button>
                      </div>

                    </div>
                  ))}
                </div>

              </section>
            ))}
          </div>
        )}

      </div>

      {/* Global Order Modal */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        initialItem={selectedItemForOrder}
      />

    </div>
  );
};
