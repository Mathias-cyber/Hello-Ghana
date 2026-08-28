import React from 'react';
import { ShieldCheck, Award, Globe, Compass, Users } from 'lucide-react';

export const AboutUsPage: React.FC = () => {
  return (
    <div className="py-16 bg-white min-h-[85vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-extrabold text-amber-600 uppercase tracking-wider bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            À propos de Hello Ghana
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 font-heading leading-tight">
            Nous facilitons votre projet d'apprentissage de l'anglais au Ghana.
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            De la découverte de votre école jusqu'à votre réservation et votre installation sur place, Hello Ghana est la première plateforme professionnelle dédiée au séjour linguistique au Ghana.
          </p>
        </div>

        {/* Banner Image */}
        <div className="rounded-3xl overflow-hidden shadow-2xl h-80 bg-slate-900 relative">
          <img
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80"
            alt="Étudiants au Ghana"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <p className="text-lg font-extrabold font-heading">« Le Ghana est le hub anglophone par excellence en Afrique de l'Ouest. »</p>
          </div>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 font-heading">Notre Mission</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Offrir une solution fiable, humaine et 100% transparente permettant à toute personne vivant dans son pays d'origine de choisir son établissement de langue au Ghana, de vérifier les certificats et d'effectuer sa réservation en toute sérénité.
            </p>
          </div>

          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-bold">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 font-heading">Pourquoi Choisir le Ghana ?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Reconnu pour sa stabilité politique, sa légendaire hospitalité ("Akwaaba") et ses excellentes académies de langue anglaise, le Ghana offre une alternative moderne, chaleureuse et économique aux destinations occidentales.
            </p>
          </div>
        </div>

        {/* Trust Pillars */}
        <div className="space-y-6">
          <h2 className="text-2xl font-extrabold text-slate-900 font-heading text-center">Nos Engagements Qualité</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-slate-200 space-y-2 text-center">
              <ShieldCheck className="w-8 h-8 text-amber-500 mx-auto" />
              <h4 className="font-extrabold text-slate-900 text-sm font-heading">Écoles Partenaires Certifiées</h4>
              <p className="text-xs text-slate-500">Toutes les écoles sont agréées par le Ghana Education Service (GES).</p>
            </div>
            <div className="p-6 rounded-2xl border border-slate-200 space-y-2 text-center">
              <Award className="w-8 h-8 text-emerald-500 mx-auto" />
              <h4 className="font-extrabold text-slate-900 text-sm font-heading">Prix Transparents</h4>
              <p className="text-xs text-slate-500">Tarifs directs sans aucun frais intermédiaire caché.</p>
            </div>
            <div className="p-6 rounded-2xl border border-slate-200 space-y-2 text-center">
              <Users className="w-8 h-8 text-amber-500 mx-auto" />
              <h4 className="font-extrabold text-slate-900 text-sm font-heading">Accompagnement Dédié</h4>
              <p className="text-xs text-slate-500">Une équipe disponible avant, pendant et après votre séjour.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
