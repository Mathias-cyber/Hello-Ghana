import React, { useState } from 'react';
import { User, Booking, BookingStatus } from '../../types';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { User as UserIcon, Calendar, FileText, Download, Mail, CheckCircle2, Clock, XCircle, AlertTriangle, ShieldCheck, MapPin, Building } from 'lucide-react';

export const UserDashboard: React.FC = () => {
  const { t } = useLanguage();
  const { currentUser, bookings, setViewingReceiptBooking, setEmailPreviewModal, registerUser } = useApp();

  const [activeTab, setActiveTab] = useState<'bookings' | 'profile' | 'documents'>('bookings');

  // Filter bookings for current user
  const userBookings = bookings.filter(b => 
    b.userId === currentUser?.id || 
    b.studentEmail.toLowerCase() === currentUser?.email.toLowerCase()
  );

  // Status color helper
  const getStatusBadge = (status: BookingStatus) => {
    switch (status) {
      case 'Confirmée':
        return <span className="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Confirmée</span>;
      case 'Paiement en cours':
        return <span className="bg-amber-100 text-amber-900 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Paiement en cours</span>;
      case 'En attente':
        return <span className="bg-blue-100 text-blue-800 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> En attente</span>;
      case 'Annulée':
        return <span className="bg-rose-100 text-rose-800 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1"><XCircle className="w-3.5 h-3.5" /> Annulée</span>;
      case 'Terminée':
        return <span className="bg-slate-100 text-slate-800 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Terminée</span>;
      default:
        return <span className="bg-slate-100 text-slate-700 font-bold px-3 py-1 rounded-full text-xs">{status}</span>;
    }
  };

  return (
    <div className="py-12 bg-slate-50 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header Card */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative z-10 flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-amber-500 text-slate-950 font-extrabold flex items-center justify-center text-2xl shadow-lg shrink-0">
              {currentUser?.firstName.charAt(0) || 'U'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold font-heading">{currentUser?.firstName} {currentUser?.lastName}</h1>
                <span className="bg-amber-500/20 border border-amber-500/40 text-amber-400 text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full">
                  Étudiant VÉRIFIÉ
                </span>
              </div>
              <p className="text-slate-400 text-xs mt-1">{currentUser?.email} • {currentUser?.phone} ({currentUser?.country})</p>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-4 bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Réservations Actives</span>
              <span className="text-xl font-extrabold text-amber-400 font-heading">{userBookings.length}</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-5 py-3 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'bookings' ? 'bg-slate-900 text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            📋 Mes Réservations ({userBookings.length})
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-5 py-3 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'profile' ? 'bg-slate-900 text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            👤 Mon Profil
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`px-5 py-3 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'documents' ? 'bg-slate-900 text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            📂 Mes Documents & Reçus
          </button>
        </div>

        {/* BOOKINGS TAB */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            {userBookings.length > 0 ? (
              <div className="space-y-4">
                {userBookings.map((b) => (
                  <div key={b.id} className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-4">
                    
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold text-slate-400">N° {b.id}</span>
                          <span>•</span>
                          <span className="text-xs text-slate-500">Date : {formatDate(b.createdAt)}</span>
                        </div>
                        <h3 className="text-lg font-extrabold text-slate-900 font-heading mt-1">{b.courseName}</h3>
                        <p className="text-xs text-amber-700 font-semibold flex items-center gap-1">
                          <Building className="w-3.5 h-3.5" />
                          <span>{b.schoolName}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        {getStatusBadge(b.paymentStatus)}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                      <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Durée</span>
                        <span className="font-bold text-slate-900">{b.durationWeeks} semaines</span>
                      </div>
                      <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Date de début</span>
                        <span className="font-bold text-slate-900">{formatDate(b.startDate)}</span>
                      </div>
                      <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Hébergement</span>
                        <span className="font-bold text-slate-900 capitalize">{b.accommodationOption.replace('_', ' ')}</span>
                      </div>
                      <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Montant Total</span>
                        <span className="font-extrabold text-emerald-600 text-sm">{formatCurrency(b.totalAmountEur)}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100">
                      <button
                        onClick={() => setEmailPreviewModal({ open: true, type: 'payment_confirmed', booking: b })}
                        className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 px-3 py-2 rounded-xl border border-slate-200"
                      >
                        <Mail className="w-3.5 h-3.5 text-amber-500" />
                        <span>Aperçu de l'email</span>
                      </button>

                      <button
                        onClick={() => setViewingReceiptBooking(b)}
                        className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xs"
                      >
                        <FileText className="w-3.5 h-3.5 text-amber-400" />
                        <span>Télécharger le reçu</span>
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto space-y-3">
                <Calendar className="w-10 h-10 text-slate-400 mx-auto" />
                <h3 className="text-base font-bold text-slate-900">Aucune réservation pour le moment</h3>
                <p className="text-xs text-slate-500">{t('dash_no_bookings')}</p>
              </div>
            )}
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 space-y-6 max-w-2xl">
            <h3 className="text-lg font-extrabold text-slate-900 font-heading">Informations Personnelles</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Prénom</label>
                <input type="text" readOnly value={currentUser?.firstName || ''} className="w-full bg-slate-50 border rounded-xl px-4 py-3 font-semibold text-slate-800" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Nom</label>
                <input type="text" readOnly value={currentUser?.lastName || ''} className="w-full bg-slate-50 border rounded-xl px-4 py-3 font-semibold text-slate-800" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Email</label>
                <input type="email" readOnly value={currentUser?.email || ''} className="w-full bg-slate-50 border rounded-xl px-4 py-3 font-semibold text-slate-800" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Téléphone</label>
                <input type="text" readOnly value={currentUser?.phone || ''} className="w-full bg-slate-50 border rounded-xl px-4 py-3 font-semibold text-slate-800" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Pays de résidence</label>
                <input type="text" readOnly value={currentUser?.country || ''} className="w-full bg-slate-50 border rounded-xl px-4 py-3 font-semibold text-slate-800" />
              </div>
            </div>
          </div>
        )}

        {/* DOCUMENTS TAB */}
        {activeTab === 'documents' && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 space-y-6">
            <h3 className="text-lg font-extrabold text-slate-900 font-heading">Mes Documents de Voyage & Attestations</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                <FileText className="w-8 h-8 text-amber-500" />
                <h4 className="font-extrabold text-slate-900 text-xs">Attestation d'Inscription Prealable</h4>
                <p className="text-[11px] text-slate-500">Document officiel récapitulant votre admission dans l'école ghanéenne partenaire.</p>
                <button
                  onClick={() => alert("Impression automatique du document d'attestation de réservation")}
                  className="w-full bg-slate-900 text-white font-bold text-xs py-2 rounded-xl"
                >
                  Télécharger PDF
                </button>
              </div>

              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                <ShieldCheck className="w-8 h-8 text-emerald-500" />
                <h4 className="font-extrabold text-slate-900 text-xs">Reçu Officiel de Paiement</h4>
                <p className="text-[11px] text-slate-500">Reçu fiscal Hello Ghana certifiant le paiement intégral ou l'acompte versé.</p>
                <button
                  onClick={() => {
                    if (userBookings[0]) setViewingReceiptBooking(userBookings[0]);
                    else alert("Aucun reçu disponible.");
                  }}
                  className="w-full bg-emerald-600 text-white font-bold text-xs py-2 rounded-xl"
                >
                  Afficher le reçu
                </button>
              </div>

              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                <MapPin className="w-8 h-8 text-blue-500" />
                <h4 className="font-extrabold text-slate-900 text-xs">Guide d'Accueil & Visa Ghana</h4>
                <p className="text-[11px] text-slate-500">Guide pratique comprenant les conseils d'arrivée à l'aéroport de Kotoka (Accra).</p>
                <button
                  onClick={() => alert("Téléchargement du Guide Étudiant Ghana 2026...")}
                  className="w-full bg-slate-800 text-white font-bold text-xs py-2 rounded-xl"
                >
                  Télécharger le Guide
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
