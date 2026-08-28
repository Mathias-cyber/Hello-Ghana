import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';

export const FAQSection: React.FC = () => {
  const { t } = useLanguage();
  const { siteSettings } = useApp();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Pourquoi apprendre l\'anglais au Ghana ?',
      a: 'Le Ghana est l\'un des pays anglophones les plus stables, sûrs et accueillants d\'Afrique de l\'Ouest. Étudier à Accra, Kumasi ou Cape Coast vous offre une immersion linguistique quotidienne complète à un coût nettement inférieur à celui du Royaume-Uni ou des États-Unis, sans démarches de visa complexes.'
    },
    {
      q: 'Combien coûte une formation d\'anglais au Ghana ?',
      a: 'Les tarifs démarrent à partir de 95 € / semaine selon l\'établissement et la formule choisie. À cela s\'ajoutent des frais d\'inscription uniques (généralement 40 € à 60 €). L\'ensemble des coûts est affiché en toute transparence avant la confirmation.'
    },
    {
      q: 'Dois-je créer un compte pour consulter les écoles et les prix ?',
      a: 'Non ! L\'accès à l\'ensemble du catalogue, aux fiches détaillées des écoles, aux photos, aux programmes et aux tarifs est 100% libre et gratuit. La création de compte n\'est obligatoire qu\'au moment de réserver.'
    },
    {
      q: 'Quels moyens de paiement sont disponibles ?',
      a: 'Nous acceptons Orange Money, MTN Mobile Money et la Carte bancaire. Pour la carte bancaire, vous êtes accompagné en direct par un conseiller Hello Ghana sur WhatsApp afin de sécuriser votre transaction.'
    },
    {
      q: 'Comment fonctionne le paiement par carte bancaire avec accompagnement WhatsApp ?',
      a: 'Lorsque vous choisissez le paiement par Carte bancaire, vous êtes automatiquement redirigé vers la conversation WhatsApp officielle de Hello Ghana. Un membre de notre équipe vous guide étape par étape pour valider votre règlement en toute sécurité.'
    },
    {
      q: 'Quand vais-je recevoir mon reçu de réservation ?',
      a: 'Dès le paiement validé, un reçu officiel au format PDF est généré automatiquement. Vous pouvez le télécharger directement sur le site et vous recevez également une confirmation par email.'
    },
    {
      q: 'L\'hébergement est-il inclus dans les formations ?',
      a: 'Plusieurs écoles partenaires proposent des résidences étudiantes intégrées, des studios privés ou des familles d\'accueil ghanéennes. Vous pouvez sélectionner ou refuser l\'option d\'hébergement lors de votre réservation.'
    },
    {
      q: 'Quel certificat vais-je obtenir à la fin de ma formation ?',
      a: 'Toutes nos écoles partenaires délivrent un certificat officiel de fin de formation reconnu par le Ghana Education Service (GES) ou des diplômes d\'établissement précisant la durée et le niveau atteint (CECRL).'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-extrabold text-amber-600 tracking-wider uppercase bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Foire Aux Questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Questions Fréquemment Posées
          </h2>
          <p className="text-slate-600 text-base">
            Trouvez les réponses à toutes vos interrogations sur votre futur séjour d'études au Ghana.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200/80 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-sm font-bold text-slate-900 hover:text-amber-600 transition-colors gap-4"
                >
                  <span className="flex items-center gap-3 font-heading">
                    <HelpCircle className="w-4 h-4 text-amber-500 shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-amber-500' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-200/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* WhatsApp Help Banner */}
        <div className="mt-12 bg-amber-500/10 border border-amber-500/30 rounded-3xl p-6 text-center space-y-3">
          <h4 className="font-bold text-slate-900 text-base font-heading">Vous avez une autre question ?</h4>
          <p className="text-xs text-slate-600">Notre équipe d'assistance répond à toutes vos questions en direct sur WhatsApp.</p>
          <a
            href={`https://wa.me/${siteSettings.officialWhatsAppNumber.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Discuter avec nous sur WhatsApp ({siteSettings.officialWhatsAppNumber})</span>
          </a>
        </div>

      </div>
    </section>
  );
};
