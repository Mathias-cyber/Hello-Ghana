import React from 'react';
import { Search, GitCompare, CheckCircle, Calendar, CreditCard, FileCheck, PlaneTakeoff, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';

export const HowItWorksSection: React.FC = () => {
  const { t } = useLanguage();
  const { setActiveTab } = useApp();

  const steps = [
    {
      step: 'Étape 1',
      icon: <Search className="w-6 h-6 text-amber-500" />,
      title: t('step_1_title'),
      desc: t('step_1_desc')
    },
    {
      step: 'Étape 2',
      icon: <GitCompare className="w-6 h-6 text-blue-500" />,
      title: t('step_2_title'),
      desc: t('step_2_desc')
    },
    {
      step: 'Étape 3',
      icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
      title: t('step_3_title'),
      desc: t('step_3_desc')
    },
    {
      step: 'Étape 4',
      icon: <Calendar className="w-6 h-6 text-amber-500" />,
      title: t('step_4_title'),
      desc: t('step_4_desc')
    },
    {
      step: 'Étape 5',
      icon: <CreditCard className="w-6 h-6 text-purple-500" />,
      title: t('step_5_title'),
      desc: t('step_5_desc')
    },
    {
      step: 'Étape 6',
      icon: <FileCheck className="w-6 h-6 text-emerald-500" />,
      title: t('step_6_title'),
      desc: t('step_6_desc')
    },
    {
      step: 'Étape 7',
      icon: <PlaneTakeoff className="w-6 h-6 text-blue-500" />,
      title: t('step_7_title'),
      desc: t('step_7_desc')
    }
  ];

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-extrabold text-amber-400 tracking-wider uppercase bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            Parcours de Réservation Simplifié
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
            {t('how_title')}
          </h2>
          <p className="text-slate-300 text-base">
            {t('how_subtitle')}
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-800/80 rounded-2xl p-6 border border-slate-700/80 hover:border-amber-500/50 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-700 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-xs font-bold text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-700">
                    {item.step}
                  </span>
                </div>

                <h3 className="font-bold text-white text-base mb-2 font-heading">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}

          {/* CTA Box in Grid */}
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-slate-950 flex flex-col justify-between shadow-xl">
            <div>
              <span className="text-xs font-extrabold tracking-wider uppercase bg-slate-950/10 px-2.5 py-1 rounded text-slate-950">
                Prêt à vous lancer ?
              </span>
              <h3 className="font-extrabold text-xl mt-3 font-heading leading-snug">
                Trouvez votre école idéale dès aujourd'hui.
              </h3>
              <p className="text-xs font-medium text-slate-900/80 mt-2">
                Aucun paiement n'est exigé pour consulter les fiches écoles et comparer les formations.
              </p>
            </div>

            <button
              onClick={() => { setActiveTab('schools'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="mt-6 bg-slate-950 hover:bg-slate-900 text-white font-bold px-5 py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-all"
            >
              <span>{t('cta_find_school')}</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
