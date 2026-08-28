import React from 'react';
import { MapPin, Award, ArrowRight, Home, Users, CheckCircle2 } from 'lucide-react';
import type { School } from '../../types';
import { RatingStars } from '../common/RatingStars';
import { formatCurrency } from '../../utils/formatters';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';

interface SchoolCardProps {
  school: School;
}

export const SchoolCard: React.FC<SchoolCardProps> = ({ school }) => {
  const { t } = useLanguage();
  const { setSelectedSchool } = useApp();

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/90 transition-all duration-300 flex flex-col group hover:-translate-y-1">
      
      {/* Cover Image & Badges */}
      <div className="relative h-52 overflow-hidden bg-slate-100">
        <img
          src={school.bannerImage}
          alt={school.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

        {/* Top Location & Verified Badges */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="bg-slate-900/90 backdrop-blur-md text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-slate-700 shadow-sm flex items-center gap-1">
            <MapPin className="w-3 h-3 text-amber-400" />
            <span>{school.city} — {school.neighborhood}</span>
          </span>
        </div>

        {school.verified && (
          <div className="absolute top-4 right-4">
            <span className="bg-emerald-500/90 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Certifié</span>
            </span>
          </div>
        )}

        {/* School Logo & Title Overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div className="flex items-center gap-3">
            <img
              src={school.logo}
              alt={school.name}
              className="w-12 h-12 rounded-xl border-2 border-white object-cover shadow-md bg-white shrink-0"
            />
            <div>
              <h3 className="text-lg font-extrabold text-white font-heading leading-snug drop-shadow-sm">
                {school.name}
              </h3>
              <p className="text-xs text-slate-200 flex items-center gap-1 font-medium">
                <span>{school.internationalRatio}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        
        {/* Rating & Short Desc */}
        <div className="space-y-2.5">
          <RatingStars rating={school.rating} count={school.reviewsCount} />
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {school.shortDescription}
          </p>
        </div>

        {/* Features Chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {school.hasAccommodation && (
            <span className="bg-slate-100 text-slate-700 text-[11px] font-semibold px-2.5 py-1 rounded-md flex items-center gap-1">
              <Home className="w-3 h-3 text-slate-500" />
              <span>Hébergement</span>
            </span>
          )}
          <span className="bg-amber-50 text-amber-800 text-[11px] font-semibold px-2.5 py-1 rounded-md flex items-center gap-1">
            <Award className="w-3 h-3 text-amber-600" />
            <span>Certificat GES</span>
          </span>
          <span className="bg-slate-100 text-slate-700 text-[11px] font-semibold px-2.5 py-1 rounded-md flex items-center gap-1">
            <Users className="w-3 h-3 text-slate-500" />
            <span>{school.courses.length} Formations</span>
          </span>
        </div>

        {/* Bottom Price & CTA */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider block">{t('school_from')}</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-extrabold text-slate-900 font-heading">
                {formatCurrency(school.startingPriceEur)}
              </span>
              <span className="text-xs text-slate-500 font-medium">{t('school_per_week')}</span>
            </div>
          </div>

          <button
            onClick={() => setSelectedSchool(school)}
            className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-all flex items-center gap-1.5 group-hover:bg-amber-500 group-hover:text-slate-950"
          >
            <span>{t('school_details_btn')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </div>
  );
};
