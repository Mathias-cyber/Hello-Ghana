import React, { useState } from 'react';
import { GraduationCap, Shield, User, Lock, Mail, Phone, Globe, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';

export const AuthModal: React.FC = () => {
  const { t } = useLanguage();
  const { login, registerUser, setActiveTab } = useApp();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Registration fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('Sénégal');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      login(email, email.includes('admin') ? 'admin' : 'client');
      setActiveTab('dashboard');
    } else {
      if (!acceptedTerms) {
        alert("Veuillez accepter les conditions générales.");
        return;
      }
      registerUser({
        firstName,
        lastName,
        email,
        phone,
        country
      });
      setActiveTab('dashboard');
    }
  };

  return (
    <div className="py-16 bg-slate-50 min-h-[85vh] flex items-center justify-center">
      <div className="max-w-md w-full mx-auto px-4">
        
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-6">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center mx-auto shadow-md">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 font-heading">
              {mode === 'login' ? 'Connexion à Hello Ghana' : 'Créer mon compte Étudiant'}
            </h2>
            <p className="text-xs text-slate-500">
              {mode === 'login' ? 'Accédez à vos réservations et vos reçus' : 'Préparez votre projet d\'études au Ghana'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            
            {mode === 'signup' && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Prénom *</label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Amadou"
                      className="w-full bg-slate-50 border rounded-xl px-3.5 py-2.5 text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Nom *</label>
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Diallo"
                      className="w-full bg-slate-50 border rounded-xl px-3.5 py-2.5 text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Numéro WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+221 77 123 45 67"
                    className="w-full bg-slate-50 border rounded-xl px-3.5 py-2.5 text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Pays de résidence *</label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-slate-50 border rounded-xl px-3.5 py-2.5 text-slate-900 font-medium"
                  >
                    <option value="Sénégal">Sénégal 🇸🇳</option>
                    <option value="Côte d'Ivoire">Côte d'Ivoire 🇨🇮</option>
                    <option value="Cameroun">Cameroun 🇨🇲</option>
                    <option value="Togo">Togo 🇹🇬</option>
                    <option value="Bénin">Bénin 🇧🇯</option>
                    <option value="Mali">Mali 🇲🇱</option>
                    <option value="Guinée">Guinée 🇬🇳</option>
                    <option value="France">France 🇫🇷</option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="font-bold text-slate-700 block mb-1">Adresse Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre.email@example.com"
                className="w-full bg-slate-50 border rounded-xl px-3.5 py-2.5 text-slate-900"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Mot de passe *</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 border rounded-xl px-3.5 py-2.5 text-slate-900"
              />
            </div>

            {mode === 'signup' && (
              <label className="flex items-start gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-0.5 rounded text-amber-500 border-slate-300"
                />
                <span className="text-[11px] text-slate-600">
                  J'accepte les conditions générales d'utilisation et la politique de confidentialité de Hello Ghana.
                </span>
              </label>
            )}

            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>{mode === 'login' ? 'Se connecter' : 'Créer mon compte'}</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </button>
          </form>

          {/* Quick Demo Credentials Notice */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-[11px] space-y-1">
            <p className="font-bold text-slate-900 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-amber-500" /> Compte Démo Rapide :
            </p>
            <p className="text-slate-600">Admin : <button onClick={() => login('admin@helloghana.com', 'admin')} className="text-amber-600 underline font-bold">admin@helloghana.com</button></p>
            <p className="text-slate-600">Étudiant : <button onClick={() => login('amadou.diallo@example.com', 'client')} className="text-amber-600 underline font-bold">amadou.diallo@example.com</button></p>
          </div>

          {/* Switch Mode Button */}
          <div className="pt-2 text-center text-xs text-slate-600">
            {mode === 'login' ? (
              <p>
                Vous n'avez pas de compte ?{' '}
                <button onClick={() => setMode('signup')} className="font-bold text-amber-600 hover:underline">
                  Créer un compte
                </button>
              </p>
            ) : (
              <p>
                Vous avez déjà un compte ?{' '}
                <button onClick={() => setMode('login')} className="font-bold text-amber-600 hover:underline">
                  Se connecter
                </button>
              </p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
