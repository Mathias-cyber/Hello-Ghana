import React from 'react';
import { Search, MapPin, Calendar, CreditCard, BookOpen, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';

export const SearchFilter: React.FC = () => {
  const { t } = useLanguage();
  const { searchFilters, setSearchFilters, resetFilters, setActiveTab } = useApp();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveTab('schools');
  };

  return (
    <div id="search-filter-section" className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200/80 p-6 lg:p-8 backdrop-blur-xl">
        
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-heading">{t('search_title')}</h3>
              <p className="text-xs text-slate-500">Filtrez les établissements ghanéens selon vos critères exacts</p>
            </div>
          </div>

          <button
            onClick={resetFilters}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 font-semibold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t('search_reset')}</span>
          </button>
        </div>

        <form onSubmit={handleSearchSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Search Query */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5 text-amber-500" />
                Nom ou mot-clé
              </label>
              <input
                type="text"
                value={searchFilters.searchQuery}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
                placeholder="Ex: East Legon, TOEFL..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>

            {/* City */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                Ville du Ghana
              </label>
              <select
                value={searchFilters.city}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, city: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white font-medium"
              >
                <option value="">{t('search_city')}</option>
                <option value="Accra">Accra (Capitale)</option>
                <option value="Kumasi">Kumasi (Ashanti)</option>
                <option value="Cape Coast">Cape Coast (Littoral)</option>
                <option value="Takoradi">Takoradi (Côte)</option>
                <option value="Tamale">Tamale (Nord)</option>
              </select>
            </div>

            {/* Course Category */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-amber-500" />
                {t('search_type')}
              </label>
              <select
                value={searchFilters.courseCategory}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, courseCategory: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white font-medium"
              >
                <option value="">Toutes les formations</option>
                <option value="general">Anglais Général (Standard)</option>
                <option value="intensive">Anglais Intensif Immersion</option>
                <option value="business">Business English & Executive</option>
                <option value="beginners">Anglais pour Débutants</option>
                <option value="exam_prep">Préparation TOEFL / IELTS</option>
              </select>
            </div>

            {/* Duration */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-500" />
                {t('search_duration')}
              </label>
              <select
                value={searchFilters.durationWeeks}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, durationWeeks: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white font-medium"
              >
                <option value={4}>4 semaines (1 mois)</option>
                <option value={8}>8 semaines (2 mois)</option>
                <option value={12}>12 semaines (3 mois)</option>
                <option value={24}>24 semaines (6 mois)</option>
                <option value={48}>48 semaines (1 an)</option>
              </select>
            </div>

          </div>

          {/* Bottom Bar Controls & CTA */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={searchFilters.hasAccommodation}
                  onChange={(e) => setSearchFilters(prev => ({ ...prev, hasAccommodation: e.target.checked }))}
                  className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500 border-slate-300"
                />
                <span>Hébergement disponible sur place</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-3.5 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>{t('search_btn')}</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
