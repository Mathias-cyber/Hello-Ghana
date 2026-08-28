import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const FAQPage: React.FC = () => {
  const { siteSettings } = useApp();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Pourquoi apprendre l'anglais au Ghana ?",
      a: "Le Ghana est le pays anglophone le plus stable, sécurisé et accueillant d'Afrique de l'Ouest. Étudier à Accra ou Kumasi offre une immersion linguistique totale à des tarifs 3 à 4 fois plus abordables qu'en Angleterre ou aux États-Unis, sans soucis majeurs de visa."
    },
    {
      q: "Combien coûte une formation d'anglais au Ghana ?",
      a: "Les frais de scolarité varient entre 95 € et 195 € par semaine selon l'intensité (General English, Intensive Immersion ou Business English). Des frais d'inscription uniques d'environ 40 € à 60 € s'appliquent lors de la première réservation."
    },
    {
      q: "Combien de temps peut durer une formation ?",
      a: "La durée minimale est de 2 à 4 semaines, et la formation peut s'étendre jusqu'à 48 semaines (1 an). Vous pouvez choisir la durée exacte qui convient à vos disponibilités et objectifs."
    },
    {
      q: "Dois-je créer un compte pour consulter les écoles ?",
      a: "Non, la consultation des écoles, des galeries photos, des programmes, des certificats et des tarifs est 100% libre et accessible sans aucun compte."
    },
    {
      q: "Dois-je créer un compte pour réserver ?",
      a: "La création de compte s'effectue automatiquement et simplement au moment de valider votre réservation et votre paiement, afin de vous permettre de suivre votre dossier et retrouver votre reçu."
    },
    {
      q: "Quels moyens de paiement sont disponibles sur Hello Ghana ?",
      a: "Nous acceptons Orange Money, MTN Mobile Money (MoMo) ainsi que les paiements par Carte bancaire (Visa/Mastercard) avec l'accompagnement personnalisé d'un conseiller Hello Ghana sur WhatsApp."
    },
    {
      q: "Comment fonctionne le paiement Orange Money ?",
      a: "Sélectionnez Orange Money lors du paiement, composez le code USSD indiqué (*144#) sur votre téléphone, validez le transfert vers notre compte marchand puis saisissez la référence de transaction."
    },
    {
      q: "Comment fonctionne le paiement MTN Mobile Money ?",
      a: "Sélectionnez MTN MoMo, utilisez le code marchand Hello Ghana (*170#), validez le transfert et renseignez votre numéro de référence pour validation immédiate."
    },
    {
      q: "Comment fonctionne le paiement par Carte bancaire ?",
      a: "Lorsque vous choisissez Carte bancaire, vous êtes directement redirigé vers une conversation WhatsApp officielle. Un membre de notre équipe vous accompagne pas à pas pour effectuer le règlement sécurisé par carte."
    },
    {
      q: "Quand vais-je recevoir mon reçu et ma confirmation ?",
      a: "Votre reçu officiel et votre attestation d'inscription préalable sont générés instantanément dès la confirmation du paiement. Un email contenant vos documents vous est envoyé automatiquement."
    },
    {
      q: "Puis-je annuler ou modifier la date de ma réservation ?",
      a: "Oui ! Vous pouvez modifier vos dates de début sans frais jusqu'à 14 jours avant le début du cours en contactant notre support sur WhatsApp ou par email."
    },
    {
      q: "L'hébergement est-il inclus dans les tarifs ?",
      a: "Vous pouvez choisir d'ajouter une option d'hébergement lors de votre réservation : chambre partagée en résidence étudiante, studio privé climatisé ou famille d'accueil ghanéenne en immersion."
    },
    {
      q: "Quel certificat vais-je recevoir à la fin de la formation ?",
      a: "Toutes nos écoles délivrent un Certificat Officiel reconnu par le Ghana Education Service (GES), le British Council ou les autorités académiques ghanéennes, attestant de votre niveau CECRL (A1 à C2)."
    },
    {
      q: "Comment savoir si mon inscription est définitivement confirmée ?",
      a: "Dès que le paiement est validé, le statut passe à « Confirmée ». Vous recevez votre reçu officiel avec numéro de dossier unique que vous présenterez à l'école dès votre arrivée."
    },
    {
      q: "Comment contacter l'équipe Hello Ghana ?",
      a: `Vous pouvez nous contacter 7j/7 via WhatsApp au ${siteSettings.officialWhatsAppNumber} ou par email à ${siteSettings.officialEmail}.`
    }
  ];

  return (
    <div className="py-16 bg-white min-h-[85vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-extrabold text-amber-600 uppercase tracking-wider bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Foire Aux Questions (FAQ)
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Toutes vos questions sur les séjours d'anglais au Ghana
          </h1>
          <p className="text-sm text-slate-600">
            Retrouvez les réponses claires sur le processus de réservation, les paiements, les cours et l'arrivée au Ghana.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl border border-slate-200/90 overflow-hidden transition-all">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-slate-900 text-sm font-heading hover:bg-slate-100 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-amber-600 transition-transform ${openIndex === idx ? 'rotate-180' : ''}`} />
              </button>
              {openIndex === idx && (
                <div className="p-5 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
