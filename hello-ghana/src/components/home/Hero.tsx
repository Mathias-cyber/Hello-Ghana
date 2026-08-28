import React from 'react';
import { Search, Compass, ShieldCheck, Award, Users, Star, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';

export const Hero: React.FC = () => {
  const { t } = useLanguage();
  const { setActiveTab } = useApp();

  return (
    <div className="relative bg-slate-950 text-white overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80"
          alt="Étudiants au Ghana"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-8">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-4 py-2 rounded-full text-xs font-semibold tracking-wide backdrop-blur-md">
            <span className="text-base">🇬🇭</span>
            <span>{t('hero_badge')}</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] font-heading">
            Apprenez l'anglais au Ghana.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400">
              Préparez votre nouvelle expérience.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-normal">
            {t('hero_subtitle')}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => {
                setActiveTab('schools');
                const el = document.getElementById('search-filter-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-7 py-4 rounded-2xl text-base shadow-xl shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>{t('hero_cta_primary')}</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => {
                setActiveTab('how-it-works');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 bg-slate-900/80 hover:bg-slate-800 text-white font-semibold px-6 py-4 rounded-2xl text-base border border-slate-700/80 backdrop-blur-md transition-all hover:border-slate-500"
            >
              <Compass className="w-5 h-5 text-amber-400" />
              <span>{t('hero_cta_secondary')}</span>
            </button>
          </div>

          {/* Trust Badges */}
          <div className="pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-6 text-center sm:text-left">
            <div>
              <div className="flex items-center gap-2 text-amber-400 font-extrabold text-2xl sm:text-3xl font-heading">
                <Award className="w-6 h-6 text-amber-400 hidden sm:inline" />
                <span>100%</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 font-medium">{t('hero_stat_schools')}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-emerald-400 font-extrabold text-2xl sm:text-3xl font-heading">
                <Users className="w-6 h-6 text-emerald-400 hidden sm:inline" />
                <span>5 000+</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 font-medium">{t('hero_stat_students')}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-amber-400 font-extrabold text-2xl sm:text-3xl font-heading">
                <Star className="w-6 h-6 text-amber-400 fill-amber-400 hidden sm:inline" />
                <span>4.9/5</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 font-medium">{t('hero_stat_satisfaction')}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
