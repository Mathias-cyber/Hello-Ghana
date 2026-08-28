import React, { useState } from 'react';
import { Mail, MapPin, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ContactPage: React.FC = () => {
  const { siteSettings, showToast } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Votre message a été transmis ! Notre équipe vous répondra sous 24h.');
  };

  const handleWhatsAppRedirect = () => {
    const cleanNumber = siteSettings.officialWhatsAppNumber.replace(/[^0-9]/g, '');
    const waUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent("Bonjour Hello Ghana ! J'ai des questions concernant mon séjour d'études au Ghana.")}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="py-16 bg-slate-50 min-h-[85vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-extrabold text-amber-600 uppercase tracking-wider bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Assistance & Contact 7j/7
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Nous sommes à votre écoute
          </h1>
          <p className="text-sm text-slate-600">
            Une question sur une école, les tarifs ou votre arrivée au Ghana ? Notre équipe d'enseignants et de conseillers vous accompagne.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Contact Details Column */}
          <div className="space-y-6 md:col-span-1">
            
            <div className="bg-slate-900 text-white p-6 rounded-3xl space-y-6 shadow-xl">
              <h3 className="text-lg font-extrabold font-heading text-amber-400">Coordonnées Officielles</h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block font-bold uppercase text-[10px]">Email Général</span>
                    <span className="font-semibold text-white">{siteSettings.officialEmail}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block font-bold uppercase text-[10px]">Assistance WhatsApp 7j/7</span>
                    <span className="font-semibold text-white">{siteSettings.officialWhatsAppNumber}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block font-bold uppercase text-[10px]">Adresse Physique au Ghana</span>
                    <span className="font-semibold text-white">{siteSettings.contactAddress}</span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp CTA Button */}
              <button
                onClick={handleWhatsAppRedirect}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-2xl text-xs shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Nous contacter sur WhatsApp</span>
              </button>
            </div>

          </div>

          {/* Form Column */}
          <div className="md:col-span-2">
            {submitted ? (
              <div className="bg-white rounded-3xl p-10 border border-slate-200 text-center space-y-4 shadow-sm">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-heading">Message Envoyé avec Succès !</h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Merci {name}. Un conseiller Hello Ghana examinera votre demande et vous contactera dans les plus brefs délais.
                </p>
                <button onClick={() => setSubmitted(false)} className="bg-slate-900 text-white text-xs font-bold px-6 py-2.5 rounded-xl">
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-lg font-extrabold text-slate-900 font-heading">Formulaire de Contact Direct</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Prénom & Nom *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Amadou Diallo"
                      className="w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Adresse Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="votre.email@example.com"
                      className="w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Numéro de Téléphone</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+221 77 000 0000"
                      className="w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Sujet de la demande *</label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Ex: Demande sur les hébergements à Accra"
                      className="w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900"
                    />
                  </div>
                </div>

                <div className="text-xs">
                  <label className="font-bold text-slate-700 block mb-1">Votre Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Posez vos questions ou décrivez votre projet..."
                    className="w-full bg-slate-50 border rounded-xl p-4 text-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>Envoyer mon message</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
