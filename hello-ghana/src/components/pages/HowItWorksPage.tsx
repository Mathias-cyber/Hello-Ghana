import React from 'react';
import { Compass, CheckCircle2, BookOpen, Search, CreditCard, Mail, Plane } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const HowItWorksPage: React.FC = () => {
  const { setActiveTab } = useApp();

  const steps = [
    {
      num: '01',
      icon: <Search className="w-6 h-6 text-amber-500" />,
      title: 'Étape 1 — Découvrez',
      desc: 'Explorez les meilleures écoles de langue certifiées situées à Accra, Kumasi, Cape Coast et Takoradi.'
    },
    {
      num: '02',
      icon: <Compass className="w-6 h-6 text-amber-500" />,
      title: 'Étape 2 — Comparez',
      desc: 'Comparez les programmes de cours (General, Intensive, Business, TOEFL/IELTS), les tarifs et les hébergements.'
    },
    {
      num: '03',
      icon: <BookOpen className="w-6 h-6 text-amber-500" />,
      title: 'Étape 3 — Choisissez',
      desc: 'Sélectionnez l\'établissement et la formule de formation adaptée à vos ambitions professionnelles ou académiques.'
    },
    {
      num: '04',
      icon: <CheckCircle2 className="w-6 h-6 text-amber-500" />,
      title: 'Étape 4 — Réservez',
      desc: 'Créez votre compte ou renseignez vos coordonnées et choisissez vos dates d\'arrivée ainsi que l\'option d\'hébergement.'
    },
    {
      num: '05',
      icon: <CreditCard className="w-6 h-6 text-amber-500" />,
      title: 'Étape 5 — Payez',
      desc: 'Réglez votre séjour en toute sécurité via Orange Money, MTN Mobile Money ou Carte bancaire avec accompagnement WhatsApp.'
    },
    {
      num: '06',
      icon: <Mail className="w-6 h-6 text-amber-500" />,
      title: 'Étape 6 — Recevez votre confirmation',
      desc: 'Une attestation d\'inscription préalable et votre reçu de paiement officiel (PDF) vous sont envoyés par email et sont consultables dans votre espace.'
    },
    {
      num: '07',
      icon: <Plane className="w-6 h-6 text-emerald-500" />,
      title: 'Étape 7 — Préparez votre départ',
      desc: 'L\'équipe Hello Ghana vous accompagne dans la préparation de votre voyage (visa, navette aéroport, conseils pratiques à Accra).'
    }
  ];

  return (
    <div className="py-16 bg-white min-h-[85vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-extrabold text-amber-600 uppercase tracking-wider bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Guide du Voyageur Étudiant
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Comment fonctionne Hello Ghana ?
          </h1>
          <p className="text-sm text-slate-600">
            Un processus en 7 étapes simples pour réserver votre formation d'anglais au Ghana en toute sécurité avant votre départ.
          </p>
        </div>

        {/* 7 Steps List */}
        <div className="space-y-6">
          {steps.map((s, idx) => (
            <div key={idx} className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center font-extrabold text-slate-900 shadow-xs shrink-0">
                {s.icon}
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="text-lg font-extrabold text-slate-900 font-heading">{s.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Call To Action */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 text-center space-y-4 shadow-xl">
          <h2 className="text-2xl font-extrabold font-heading">Prêt à vivre votre aventure linguistique au Ghana ?</h2>
          <p className="text-xs text-slate-300 max-w-xl mx-auto">
            Trouvez l'école qui vous correspond et bénéficiez de notre accompagnement personnalisé 7j/7.
          </p>
          <button
            onClick={() => setActiveTab('schools')}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs px-8 py-4 rounded-2xl shadow-lg transition-all"
          >
            Découvrir les Écoles Maintenant
          </button>
        </div>

      </div>
    </div>
  );
};
