import React from 'react';
import { GraduationCap, Phone, Mail, MapPin, MessageSquare, ShieldCheck, Building2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { setActiveTab, siteSettings } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">
                HELLO <span className="text-amber-500">GHANA</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              La plateforme de référence pour découvrir, comparer et réserver votre formation d'anglais dans les meilleures écoles certifiées du Ghana, avant votre départ.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://wa.me/${siteSettings.officialWhatsAppNumber.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Officiel</span>
              </a>
              <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-800 px-3 py-2 rounded-xl">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Paiements Sécurisés</span>
              </div>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-4">Villes & Écoles</h4>
            <ul className="space-y-2.5 text-xs">
              <li><button onClick={() => setActiveTab('schools')} className="hover:text-amber-400 transition-colors">Écoles à Accra</button></li>
              <li><button onClick={() => setActiveTab('schools')} className="hover:text-amber-400 transition-colors">Écoles à Kumasi</button></li>
              <li><button onClick={() => setActiveTab('schools')} className="hover:text-amber-400 transition-colors">Écoles à Cape Coast</button></li>
              <li><button onClick={() => setActiveTab('schools')} className="hover:text-amber-400 transition-colors">Écoles à Takoradi</button></li>
              <li><button onClick={() => setActiveTab('schools')} className="hover:text-amber-400 transition-colors">Écoles à Tamale</button></li>
            </ul>
          </div>

          {/* Formations & Écoles Partner CTA */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-4">Espace Partenaires</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => setActiveTab('devenir-partenaire')}
                  className="bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold px-3 py-1.5 rounded-xl hover:bg-amber-500 hover:text-slate-950 transition-all flex items-center gap-1.5"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Inscrire votre école 🏫</span>
                </button>
              </li>
              <li className="pt-2"><button onClick={() => setActiveTab('courses')} className="hover:text-amber-400 transition-colors">Anglais Général</button></li>
              <li><button onClick={() => setActiveTab('courses')} className="hover:text-amber-400 transition-colors">Anglais Intensif</button></li>
              <li><button onClick={() => setActiveTab('courses')} className="hover:text-amber-400 transition-colors">Business English</button></li>
              <li><button onClick={() => setActiveTab('courses')} className="hover:text-amber-400 transition-colors">Préparation TOEFL / IELTS</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-4">Contact & Support</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span className="text-slate-400">{siteSettings.contactAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-slate-400">{siteSettings.officialEmail}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-slate-400">{siteSettings.officialWhatsAppNumber}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Payment Badges & Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          <div className="space-y-1 text-center md:text-left">
            <p className="font-semibold text-white">Moyens de paiement acceptés :</p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1">
              <span className="bg-orange-950/80 text-orange-400 border border-orange-800/50 px-2.5 py-1 rounded font-bold">Orange Money</span>
              <span className="bg-yellow-950/80 text-yellow-400 border border-yellow-800/50 px-2.5 py-1 rounded font-bold">MTN Mobile Money</span>
              <span className="bg-blue-950/80 text-blue-400 border border-blue-800/50 px-2.5 py-1 rounded font-bold">Carte Bancaire (WhatsApp)</span>
            </div>
          </div>

          <div className="text-center md:text-right max-w-md space-y-1">
            <p className="text-[11px] text-slate-500 leading-normal">
              {t('footer_disclaimer')}
            </p>
            <p className="text-[11px] text-slate-400">
              © {new Date().getFullYear()} HELLO GHANA. {t('footer_rights')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
