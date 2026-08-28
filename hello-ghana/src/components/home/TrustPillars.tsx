import React from 'react';
import { ShieldCheck, CheckCircle2, MessageSquare, CreditCard, Sparkles, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const TrustPillars: React.FC = () => {
  const { t } = useLanguage();

  const pillars = [
    {
      icon: <ShieldCheck className="w-7 h-7 text-amber-500" />,
      title: t('trust_1_title'),
      desc: t('trust_1_desc')
    },
    {
      icon: <CreditCard className="w-7 h-7 text-emerald-500" />,
      title: t('trust_2_title'),
      desc: t('trust_2_desc')
    },
    {
      icon: <MessageSquare className="w-7 h-7 text-blue-500" />,
      title: t('trust_3_title'),
      desc: t('trust_3_desc')
    },
    {
      icon: <HeartHandshake className="w-7 h-7 text-amber-500" />,
      title: 'Réservation Simplifiée Avant Départ',
      desc: 'Réservez votre école et votre logement directement depuis votre pays de résidence avant de voyager.'
    },
    {
      icon: <CheckCircle2 className="w-7 h-7 text-emerald-500" />,
      title: t('trust_4_title'),
      desc: t('trust_4_desc')
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-extrabold text-amber-600 tracking-wider uppercase bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Confiance & Transparence
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            {t('trust_title')}
          </h2>
          <p className="text-slate-600 text-base">
            {t('trust_subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 hover:shadow-md hover:-translate-y-1 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                {pillar.icon}
              </div>
              <h3 className="font-bold text-slate-900 text-sm mb-2 font-heading leading-snug">
                {pillar.title}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
