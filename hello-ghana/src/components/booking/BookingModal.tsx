import React, { useState } from 'react';
import { X, Check, ShieldCheck, ArrowRight, Smartphone, CreditCard, MessageSquare, AlertCircle, Info, DollarSign, Calendar, MapPin } from 'lucide-react';
import { School, Course, BookingStatus, PaymentMethod } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';

interface BookingModalProps {
  school: School;
  courseId: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ school, courseId, onClose }) => {
  const { t } = useLanguage();
  const { currentUser, addBooking, siteSettings, setViewingReceiptBooking, setEmailPreviewModal, registerUser } = useApp();

  const course = school.courses.find(c => c.id === courseId) || school.courses[0];

  // State
  const [step, setStep] = useState<'details' | 'summary' | 'payment'>('details');
  const [durationWeeks, setDurationWeeks] = useState<number>(course.minDurationWeeks || 4);
  const [startDate, setStartDate] = useState<string>('2026-09-15');
  const [accommodationOption, setAccommodationOption] = useState<'none' | 'shared_dorm' | 'private_studio' | 'host_family'>('shared_dorm');
  
  // Student Details
  const [studentName, setStudentName] = useState(currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : '');
  const [studentEmail, setStudentEmail] = useState(currentUser?.email || '');
  const [studentPhone, setStudentPhone] = useState(currentUser?.phone || '+221 77 000 0000');
  const [studentCountry, setStudentCountry] = useState(currentUser?.country || 'Sénégal');
  const [notes, setNotes] = useState('');

  // Payment Selection State
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('orange_money');
  const [mobileNumber, setMobileNumber] = useState(studentPhone);
  const [transactionRef, setTransactionRef] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Calculations
  const registrationFeeEur = course.registrationFeeEur;
  const tuitionFeeEur = course.tuitionFeePerWeekEur * durationWeeks;
  
  let accommodationRate = 0;
  if (accommodationOption === 'shared_dorm') accommodationRate = 50;
  if (accommodationOption === 'private_studio') accommodationRate = 100;
  if (accommodationOption === 'host_family') accommodationRate = 75;
  
  const accommodationFeeEur = accommodationRate * durationWeeks;
  const totalAmountEur = registrationFeeEur + tuitionFeeEur + accommodationFeeEur;

  // Handle final booking submit
  const handleConfirmBooking = (overrideStatus?: BookingStatus, referenceCode?: string) => {
    setIsProcessing(true);

    // Auto register user if not logged in
    if (!currentUser) {
      const parts = studentName.trim().split(' ');
      registerUser({
        firstName: parts[0] || 'Étudiant',
        lastName: parts.slice(1).join(' ') || 'Hello Ghana',
        email: studentEmail,
        phone: studentPhone,
        country: studentCountry
      });
    }

    setTimeout(() => {
      const createdBooking = addBooking({
        userId: currentUser?.id || `usr-${Date.now()}`,
        schoolId: school.id,
        courseId: course.id,
        schoolName: school.name,
        courseName: course.name,
        startDate,
        durationWeeks,
        tuitionFeeEur,
        registrationFeeEur,
        accommodationOption,
        accommodationFeeEur,
        totalAmountEur,
        paymentMethod: selectedMethod,
        paymentStatus: overrideStatus || 'Confirmée',
        paymentReference: referenceCode || transactionRef || `PAY-${Math.floor(100000 + Math.random() * 900000)}`,
        studentName: studentName || 'Étudiant Hello Ghana',
        studentEmail: studentEmail || 'etudiant@example.com',
        studentPhone,
        studentCountry,
        notes
      });

      setIsProcessing(false);
      onClose();

      // Show receipt modal & email notification preview modal!
      setViewingReceiptBooking(createdBooking);
      setEmailPreviewModal({ open: true, type: 'payment_confirmed', booking: createdBooking });
    }, 1200);
  };

  const handleWhatsAppRedirect = () => {
    // Generate pre-filled message
    const messageText = encodeURIComponent(
      `Bonjour Hello Ghana !\nJe souhaite finaliser ma réservation par Carte Bancaire.\n` +
      `École : ${school.name}\n` +
      `Formation : ${course.name} (${durationWeeks} semaines)\n` +
      `Nom : ${studentName}\n` +
      `Montant total : ${totalAmountEur} €`
    );
    const cleanNumber = siteSettings.officialWhatsAppNumber.replace(/[^0-9]/g, '');
    const waUrl = `https://wa.me/${cleanNumber}?text=${messageText}`;

    // Confirm booking in "Paiement en cours" status and open WhatsApp
    handleConfirmBooking('Paiement en cours', 'WHATSAPP-CARD-REQ');
    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden">
        
        {/* Modal Top Bar */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-500 text-slate-950 text-[10px] font-bold uppercase px-2 py-0.5 rounded">Réservation Officielle</span>
              <span className="text-xs text-slate-400">Étape {step === 'details' ? '1/3' : step === 'summary' ? '2/3' : '3/3'}</span>
            </div>
            <h2 className="text-xl font-extrabold font-heading mt-1">{course.name} — {school.name}</h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="bg-slate-100 h-1.5 w-full">
          <div
            className="bg-amber-500 h-full transition-all duration-300"
            style={{ width: step === 'details' ? '33%' : step === 'summary' ? '66%' : '100%' }}
          />
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* STEP 1: DETAILS & DURATION */}
          {step === 'details' && (
            <div className="space-y-6">
              
              {/* Course Recap Card */}
              <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/80 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-xs font-bold text-amber-900 uppercase">École Partenaire</h4>
                  <p className="text-sm font-extrabold text-slate-900">{school.name} ({school.city})</p>
                  <p className="text-xs text-slate-600 mt-0.5">📜 Certificat : {course.certificateAwarded}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 block">Prix par semaine</span>
                  <span className="text-base font-extrabold text-slate-900">{formatCurrency(course.tuitionFeePerWeekEur)}</span>
                </div>
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Duration */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Durée de la formation (semaines)</label>
                  <select
                    value={durationWeeks}
                    onChange={(e) => setDurationWeeks(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-amber-500"
                  >
                    {[2, 4, 6, 8, 12, 16, 24, 36, 48].map((w) => (
                      <option key={w} value={w}>{w} semaines ({Math.round((w / 4) * 10) / 10} mois)</option>
                    ))}
                  </select>
                </div>

                {/* Start Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Date de début souhaitée</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-amber-500"
                  />
                </div>

              </div>

              {/* Accommodation Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Option d'hébergement au Ghana</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className={`p-4 rounded-2xl border cursor-pointer transition-all ${accommodationOption === 'none' ? 'border-amber-500 bg-amber-50/50 shadow-xs' : 'border-slate-200 bg-slate-50'}`}>
                    <div className="flex items-center justify-between">
                      <input type="radio" name="acc" checked={accommodationOption === 'none'} onChange={() => setAccommodationOption('none')} className="text-amber-500" />
                      <span className="text-xs font-extrabold text-slate-900">Pas d'hébergement</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">Vous gérez votre propre logement.</p>
                  </label>

                  <label className={`p-4 rounded-2xl border cursor-pointer transition-all ${accommodationOption === 'shared_dorm' ? 'border-amber-500 bg-amber-50/50 shadow-xs' : 'border-slate-200 bg-slate-50'}`}>
                    <div className="flex items-center justify-between">
                      <input type="radio" name="acc" checked={accommodationOption === 'shared_dorm'} onChange={() => setAccommodationOption('shared_dorm')} className="text-amber-500" />
                      <span className="text-xs font-extrabold text-slate-900">Résidence Étudiante (50€/sem)</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">Chambre partagée sur le campus avec Wifi & cuisine.</p>
                  </label>

                  <label className={`p-4 rounded-2xl border cursor-pointer transition-all ${accommodationOption === 'private_studio' ? 'border-amber-500 bg-amber-50/50 shadow-xs' : 'border-slate-200 bg-slate-50'}`}>
                    <div className="flex items-center justify-between">
                      <input type="radio" name="acc" checked={accommodationOption === 'private_studio'} onChange={() => setAccommodationOption('private_studio')} className="text-amber-500" />
                      <span className="text-xs font-extrabold text-slate-900">Studio Privé (100€/sem)</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">Logement individuel climatisé proche de l'école.</p>
                  </label>

                  <label className={`p-4 rounded-2xl border cursor-pointer transition-all ${accommodationOption === 'host_family' ? 'border-amber-500 bg-amber-50/50 shadow-xs' : 'border-slate-200 bg-slate-50'}`}>
                    <div className="flex items-center justify-between">
                      <input type="radio" name="acc" checked={accommodationOption === 'host_family'} onChange={() => setAccommodationOption('host_family')} className="text-amber-500" />
                      <span className="text-xs font-extrabold text-slate-900">Famille d'Accueil (75€/sem)</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">Immersion totale dans une famille ghanéenne (repas inclus).</p>
                  </label>
                </div>
              </div>

              {/* Student Information Section */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Informations sur l'étudiant</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Nom complet</label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Ex: Amadou Diallo"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Email de contact</label>
                    <input
                      type="email"
                      required
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                      placeholder="votre.email@example.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Numéro de Téléphone (WhatsApp)</label>
                    <input
                      type="tel"
                      required
                      value={studentPhone}
                      onChange={(e) => setStudentPhone(e.target.value)}
                      placeholder="+221 77 123 45 67"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Pays de résidence</label>
                    <select
                      value={studentCountry}
                      onChange={(e) => setStudentCountry(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium"
                    >
                      <option value="Sénégal">Sénégal 🇸🇳</option>
                      <option value="Côte d'Ivoire">Côte d'Ivoire 🇨🇮</option>
                      <option value="Cameroun">Cameroun 🇨🇲</option>
                      <option value="Togo">Togo 🇹🇬</option>
                      <option value="Bénin">Bénin 🇧🇯</option>
                      <option value="Mali">Mali 🇲🇱</option>
                      <option value="Guinée">Guinée 🇬🇳</option>
                      <option value="Gabon">Gabon 🇬🇦</option>
                      <option value="Congo">RD Congo 🇨🇩</option>
                      <option value="France">France 🇫🇷</option>
                    </select>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* STEP 2: SUMMARY & BREAKDOWN */}
          {step === 'summary' && (
            <div className="space-y-6">
              
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4">
                <h3 className="text-base font-extrabold text-slate-900 font-heading">Récapitulatif Financier Transparent</h3>
                
                <div className="divide-y divide-slate-200 text-xs space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Frais d'inscription uniques Hello Ghana :</span>
                    <span className="font-bold text-slate-900">{formatCurrency(registrationFeeEur)}</span>
                  </div>

                  <div className="flex items-center justify-between pt-3">
                    <span className="text-slate-600">Frais de formation ({durationWeeks} sem. x {formatCurrency(course.tuitionFeePerWeekEur)}) :</span>
                    <span className="font-bold text-slate-900">{formatCurrency(tuitionFeeEur)}</span>
                  </div>

                  {accommodationOption !== 'none' && (
                    <div className="flex items-center justify-between pt-3">
                      <span className="text-slate-600">Frais d'hébergement ({durationWeeks} sem. x {formatCurrency(accommodationRate)}) :</span>
                      <span className="font-bold text-slate-900">{formatCurrency(accommodationFeeEur)}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 text-base font-extrabold text-slate-900">
                    <span className="text-slate-900">MONTANT TOTAL À RÉGLER :</span>
                    <span className="text-emerald-600 text-xl font-heading">{formatCurrency(totalAmountEur)}</span>
                  </div>
                </div>
              </div>

              {/* Student details verification */}
              <div className="bg-amber-50/80 p-5 rounded-2xl border border-amber-200 space-y-2 text-xs">
                <h4 className="font-bold text-amber-900 uppercase">Bénéficiaire de la réservation</h4>
                <p className="text-slate-800"><strong>Nom :</strong> {studentName || 'Non renseigné'}</p>
                <p className="text-slate-800"><strong>Email :</strong> {studentEmail || 'Non renseigné'}</p>
                <p className="text-slate-800"><strong>Téléphone :</strong> {studentPhone || 'Non renseigné'}</p>
                <p className="text-slate-800"><strong>Pays :</strong> {studentCountry}</p>
              </div>

            </div>
          )}

          {/* STEP 3: PAYMENT METHOD SELECTION */}
          {step === 'payment' && (
            <div className="space-y-6">
              
              <div className="text-center space-y-1">
                <h3 className="text-lg font-extrabold text-slate-900 font-heading">Choisissez votre moyen de paiement</h3>
                <p className="text-xs text-slate-500">Total à payer : <strong className="text-emerald-600 font-bold">{formatCurrency(totalAmountEur)}</strong></p>
              </div>

              {/* Method Selector Tabs */}
              <div className="grid grid-cols-3 gap-3">
                
                <button
                  onClick={() => setSelectedMethod('orange_money')}
                  className={`p-4 rounded-2xl border flex flex-col items-center gap-2 text-center transition-all ${
                    selectedMethod === 'orange_money' ? 'border-amber-500 bg-amber-500/10 text-amber-900 font-bold shadow-sm' : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center text-xs">OM</div>
                  <span className="text-xs">Orange Money</span>
                </button>

                <button
                  onClick={() => setSelectedMethod('mtn_momo')}
                  className={`p-4 rounded-2xl border flex flex-col items-center gap-2 text-center transition-all ${
                    selectedMethod === 'mtn_momo' ? 'border-amber-500 bg-amber-500/10 text-amber-900 font-bold shadow-sm' : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-yellow-400 text-slate-950 font-bold flex items-center justify-center text-xs">MTN</div>
                  <span className="text-xs">MTN MoMo</span>
                </button>

                <button
                  onClick={() => setSelectedMethod('card_whatsapp')}
                  className={`p-4 rounded-2xl border flex flex-col items-center gap-2 text-center transition-all ${
                    selectedMethod === 'card_whatsapp' ? 'border-amber-500 bg-amber-500/10 text-amber-900 font-bold shadow-sm' : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-500 text-white font-bold flex items-center justify-center text-xs">💳</div>
                  <span className="text-xs">Carte / WhatsApp</span>
                </button>

              </div>

              {/* ORANGE MONEY INSTRUCTIONS */}
              {selectedMethod === 'orange_money' && (
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4 text-xs">
                  <div className="flex items-center gap-2 text-orange-600 font-bold text-sm">
                    <Smartphone className="w-5 h-5" />
                    <span>Paiement par Orange Money</span>
                  </div>

                  <p className="text-slate-700 leading-relaxed">
                    {siteSettings.orangeMoneyInstructions}
                  </p>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Votre numéro Orange Money</label>
                      <input
                        type="text"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        className="w-full bg-slate-50 border rounded-xl px-3 py-2 text-slate-900 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Référence de Transaction ou ID de transfert (Simulé)</label>
                      <input
                        type="text"
                        value={transactionRef}
                        onChange={(e) => setTransactionRef(e.target.value)}
                        placeholder="Ex: OM-2026-88912"
                        className="w-full bg-slate-50 border rounded-xl px-3 py-2 text-slate-900 font-semibold"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => handleConfirmBooking('Confirmée')}
                    disabled={isProcessing}
                    className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-3.5 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    {isProcessing ? 'Validation Orange Money en cours...' : 'Confirmer et Valider mon Paiement Orange Money'}
                  </button>
                </div>
              )}

              {/* MTN MOMO INSTRUCTIONS */}
              {selectedMethod === 'mtn_momo' && (
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4 text-xs">
                  <div className="flex items-center gap-2 text-yellow-600 font-bold text-sm">
                    <Smartphone className="w-5 h-5" />
                    <span>Paiement par MTN Mobile Money (MoMo)</span>
                  </div>

                  <p className="text-slate-700 leading-relaxed">
                    {siteSettings.mtnMoMoInstructions}
                  </p>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Votre numéro MTN MoMo</label>
                      <input
                        type="text"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        className="w-full bg-slate-50 border rounded-xl px-3 py-2 text-slate-900 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Référence Transaction MTN MoMo</label>
                      <input
                        type="text"
                        value={transactionRef}
                        onChange={(e) => setTransactionRef(e.target.value)}
                        placeholder="Ex: MOMO-GH-99182"
                        className="w-full bg-slate-50 border rounded-xl px-3 py-2 text-slate-900 font-semibold"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => handleConfirmBooking('Confirmée')}
                    disabled={isProcessing}
                    className="w-full bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-extrabold py-3.5 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    {isProcessing ? 'Traitement MoMo en cours...' : 'Confirmer et Valider mon Paiement MTN MoMo'}
                  </button>
                </div>
              )}

              {/* CREDIT CARD / WHATSAPP NOTICE */}
              {selectedMethod === 'card_whatsapp' && (
                <div className="bg-emerald-50/70 p-6 rounded-3xl border border-emerald-200 space-y-4 text-xs">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                    <CreditCard className="w-5 h-5" />
                    <span>Paiement par Carte bancaire avec assistance WhatsApp</span>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-emerald-200 space-y-2 text-slate-800 leading-relaxed">
                    <p className="font-semibold text-emerald-900">
                      « {siteSettings.whatsappPaymentNotice} »
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Un conseiller Hello Ghana prendra directement en charge votre demande et vous transmettra le lien sécurisé pour régler le montant de {totalAmountEur} € par Carte Bleue / Visa / Mastercard.
                    </p>
                  </div>

                  <button
                    onClick={handleWhatsAppRedirect}
                    disabled={isProcessing}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl text-sm shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>{t('pay_whatsapp_btn')}</span>
                  </button>
                </div>
              )}

            </div>
          )}

        </div>

        {/* Bottom Actions Navigation */}
        <div className="p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          {step !== 'details' ? (
            <button
              onClick={() => setStep(step === 'payment' ? 'summary' : 'details')}
              className="text-xs font-bold text-slate-600 hover:text-slate-900 px-4 py-2"
            >
              ← Étape précédente
            </button>
          ) : (
            <span />
          )}

          {step !== 'payment' && (
            <button
              onClick={() => {
                if (!studentName || !studentEmail) {
                  alert('Veuillez renseigner votre nom et adresse email.');
                  return;
                }
                setStep(step === 'details' ? 'summary' : 'payment');
              }}
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-6 py-3 rounded-xl shadow-sm transition-all flex items-center gap-2"
            >
              <span>Continuer</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
