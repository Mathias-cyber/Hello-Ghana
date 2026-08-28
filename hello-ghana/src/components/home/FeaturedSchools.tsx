import React, { useState, useMemo } from 'react';
import { SchoolCard } from '../schools/SchoolCard';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { School, City } from '../../types';
import { Filter, Search } from 'lucide-react';

export const FeaturedSchools: React.FC = () => {
  const { t } = useLanguage();
  const { schools, searchFilters, setSearchFilters } = useApp();
  const [sortBy, setSortBy] = useState<'rating' | 'price_asc' | 'price_desc'>('rating');

  const filteredSchools = useMemo(() => {
    return schools.filter(s => {
      // City filter
      if (searchFilters.city && s.city !== searchFilters.city) return false;
      // Neighborhood filter
      if (searchFilters.neighborhood && !s.neighborhood.toLowerCase().includes(searchFilters.neighborhood.toLowerCase())) return false;
      // Accommodation
      if (searchFilters.hasAccommodation && !s.hasAccommodation) return false;
      // Category
      if (searchFilters.courseCategory) {
        const hasCategory = s.courses.some(c => c.category === searchFilters.courseCategory);
        if (!hasCategory) return false;
      }
      // Search text
      if (searchFilters.searchQuery) {
        const q = searchFilters.searchQuery.toLowerCase();
        const matchName = s.name.toLowerCase().includes(q);
        const matchCity = s.city.toLowerCase().includes(q);
        const matchNeig = s.neighborhood.toLowerCase().includes(q);
        const matchDesc = s.description.toLowerCase().includes(q);
        if (!matchName && !matchCity && !matchNeig && !matchDesc) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price_asc') return a.startingPriceEur - b.startingPriceEur;
      if (sortBy === 'price_desc') return b.startingPriceEur - a.startingPriceEur;
      return 0;
    });
  }, [schools, searchFilters, sortBy]);

  const cities: { name: string; value: City | '' }[] = [
    { name: 'Toutes les villes', value: '' },
    { name: 'Accra 📍', value: 'Accra' },
    { name: 'Kumasi 📍', value: 'Kumasi' },
    { name: 'Cape Coast 📍', value: 'Cape Coast' },
    { name: 'Takoradi 📍', value: 'Takoradi' },
    { name: 'Tamale 📍', value: 'Tamale' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title & Sorting */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-slate-100">
          <div>
            <span className="text-xs font-extrabold text-amber-600 tracking-wider uppercase bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Écoles Partenaires Certifiées
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading mt-2">
              {t('schools_title')}
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              {t('schools_subtitle')} ({filteredSchools.length} établissement{filteredSchools.length > 1 ? 's' : ''} trouvé{filteredSchools.length > 1 ? 's' : ''})
            </p>
          </div>

          {/* Sort Controls */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Trier par:</span>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="rating">Mieux notés (Avis)</option>
              <option value="price_asc">Prix croissant (€)</option>
              <option value="price_desc">Prix décroissant (€)</option>
            </select>
          </div>
        </div>

        {/* City Chips Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {cities.map((c) => (
            <button
              key={c.value}
              onClick={() => setSearchFilters(prev => ({ ...prev, city: c.value }))}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                searchFilters.city === c.value
                  ? 'bg-slate-900 text-amber-400 shadow-md scale-105'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Schools Grid */}
        {filteredSchools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSchools.map((school) => (
              <SchoolCard key={school.id} school={school} />
            ))}
          </div>
        ) : (
          <div className="bg-slate-50 rounded-3xl p-12 text-center max-w-xl mx-auto space-y-4 border border-slate-200">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Aucune école ne correspond à ces critères</h3>
            <p className="text-xs text-slate-500">Essayez de modifier la ville ou de réinitialiser vos filtres de recherche.</p>
            <button
              onClick={() => setSearchFilters({ city: '', neighborhood: '', level: '', durationWeeks: 4, maxBudgetEur: 1000, courseCategory: '', hasAccommodation: false, searchQuery: '' })}
              className="bg-slate-900 text-white text-xs font-bold px-5 py-2.5 rounded-xl"
            >
              Afficher toutes les écoles
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
