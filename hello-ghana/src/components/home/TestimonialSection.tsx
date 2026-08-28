import React from 'react';
import { Quote, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { RatingStars } from '../common/RatingStars';

export const TestimonialSection: React.FC = () => {
  const { t } = useLanguage();

  const testimonials = [
    {
      id: '1',
      studentName: 'Fatou Kante',
      studentCountry: 'Côte d\'Ivoire 🇨🇮',
      studentPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      schoolName: 'Ghana English Academy',
      courseTaken: 'Intensive English Immersion',
      durationWeeks: 8,
      rating: 5,
      comment: 'Mon expérience au Ghana a dépassé toutes mes attentes. J\'ai énormément progressé en anglais en seulement 8 semaines et j\'ai rencontré des amis venant de tout le continent. La réservation sur Hello Ghana était d\'une simplicité remarquable !',
      date: 'Juillet 2026'
    },
    {
      id: '2',
      studentName: 'Marc-André Ndombe',
      studentCountry: 'Cameroun 🇨🇲',
      studentPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      schoolName: 'Accra International Language Institute',
      courseTaken: 'Business English & Leadership',
      durationWeeks: 12,
      rating: 5,
      comment: 'En tant que cadre d\'entreprise à Douala, je devais absolument améliorer mon anglais professionnel. L\'équipe d\'Accra m\'a préparé aux négociations internationales. Le reçu PDF immédiat et le suivi WhatsApp 7j/7 rassurent énormément.',
      date: 'Juin 2026'
    },
    {
      id: '3',
      studentName: 'Aïcha Traoré',
      studentCountry: 'Mali 🇲🇱',
      studentPhoto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      schoolName: 'Cape Coast Cultural & Language Institute',
      courseTaken: 'English & Cultural Immersion',
      durationWeeks: 6,
      rating: 5,
      comment: 'J\'ai adoré la ville de Cape Coast. L\'accueil ghanéen est chaleureux et la famille d\'accueil sélectionnée par l\'école m\'a fait me sentir comme à la maison. Je parle désormais anglais avec assurance.',
      date: 'Mai 2026'
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-extrabold text-amber-600 tracking-wider uppercase bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Témoignages Réels
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Ils ont appris l'anglais au Ghana
          </h2>
          <p className="text-slate-600 text-base">
            Découvrez le retour d'expérience des étudiants francophones qui ont fait confiance à Hello Ghana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200/90 flex flex-col justify-between hover:shadow-lg transition-all relative"
            >
              <Quote className="w-10 h-10 text-amber-500/20 absolute top-6 right-6" />

              <div className="space-y-4">
                <RatingStars rating={t.rating} />

                <p className="text-xs text-slate-700 leading-relaxed italic">
                  « {t.comment} »
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={t.studentPhoto}
                  alt={t.studentName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-500 shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm font-heading">{t.studentName}</h4>
                  <p className="text-xs text-slate-500">{t.studentCountry}</p>
                  <p className="text-[11px] text-amber-700 font-medium">🎓 {t.schoolName} ({t.durationWeeks} sem.)</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
