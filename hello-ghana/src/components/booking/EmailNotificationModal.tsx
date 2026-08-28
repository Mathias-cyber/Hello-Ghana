import React from 'react';
import { X, Mail, CheckCircle2, Shield, ArrowRight } from 'lucide-react';
import { Booking, User } from '../../types';
import { formatDate, formatCurrency } from '../../utils/formatters';

interface EmailNotificationModalProps {
  data: {
    open: boolean;
    type: 'welcome' | 'booking_request' | 'payment_confirmed' | 'receipt';
    booking?: Booking;
    user?: User;
  } | null;
  onClose: () => void;
}

export const EmailNotificationModal: React.FC<EmailNotificationModalProps> = ({ data, onClose }) => {
  if (!data || !data.open) return null;

  const { type, booking, user } = data;

  let emailSubject = 'Notification Hello Ghana';
  let recipientEmail = user?.email || booking?.studentEmail || 'etudiant@example.com';
  let recipientName = user?.firstName || booking?.studentName || 'Étudiant';

  if (type === 'welcome') {
    emailSubject = '🎉 Bienvenue sur Hello Ghana ! Votre projet commence ici';
  } else if (type === 'booking_request') {
    emailSubject = `📋 Confirmation de demande de réservation #${booking?.id || ''}`;
  } else if (type === 'payment_confirmed') {
    emailSubject = `✅ Paiement confirmé pour votre séjour linguistique au Ghana #${booking?.id || ''}`;
  } else if (type === 'receipt') {
    emailSubject = `📄 Votre reçu de paiement officiel et attestation d'inscription #${booking?.id || ''}`;
  }

  return (
    <div className="fixed inset-0 z-60 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Email Client Header Bar */}
        <div className="bg-slate-900 text-white p-4 px-6 flex items-center justify-between shrink-0 border-b border-slate-800">
          <div className="flex items-center gap-2 text-xs">
            <Mail className="w-4 h-4 text-amber-400" />
            <span className="font-bold text-amber-400">[Simulateur d'Email Automatique Hello Ghana]</span>
          </div>

          <button onClick={onClose} className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Email Metadata Bar */}
        <div className="bg-slate-50 p-4 px-6 border-b border-slate-200 text-xs space-y-1">
          <p className="text-slate-600"><strong>De :</strong> Hello Ghana &lt;noreply@helloghana.com&gt;</p>
          <p className="text-slate-600"><strong>À :</strong> {recipientName} &lt;{recipientEmail}&gt;</p>
          <p className="text-slate-900 font-bold text-sm pt-1">Objet : {emailSubject}</p>
        </div>

        {/* Email Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 font-sans space-y-6 text-slate-800 text-sm">
          
          {/* Header Branding */}
          <div className="text-center pb-6 border-b border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 text-amber-400 font-extrabold flex items-center justify-center mx-auto text-lg mb-2">
              HG
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 font-heading">HELLO GHANA</h2>
            <p className="text-xs text-slate-500">Your English journey starts in Ghana</p>
          </div>

          {/* Welcome Email Content */}
          {type === 'welcome' && (
            <div className="space-y-4">
              <p className="font-bold text-slate-900">Bonjour {recipientName},</p>
              <p className="text-slate-600 leading-relaxed">
                Toute l'équipe de <strong>Hello Ghana</strong> est ravie de vous accueillir sur notre plateforme ! Votre compte étudiant a été créé avec succès.
              </p>
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-xs space-y-2">
                <p className="font-bold text-amber-900">Ce que vous pouvez faire dès maintenant :</p>
                <ul className="list-disc list-inside space-y-1 text-amber-950">
                  <li>Explorer les écoles de langue à Accra, Kumasi, Cape Coast et Takoradi</li>
                  <li>Comparer les formations, tarifs et certifications délivrées</li>
                  <li>Réserver directement votre place sans vous déplacer</li>
                </ul>
              </div>
              <p className="text-slate-600">À très vite sur Hello Ghana !</p>
            </div>
          )}

          {/* Payment Confirmed & Receipt Content */}
          {(type === 'payment_confirmed' || type === 'receipt' || type === 'booking_request') && booking && (
            <div className="space-y-4">
              <p className="font-bold text-slate-900">Cher(e) {booking.studentName},</p>
              <p className="text-slate-600 leading-relaxed">
                Nous vous confirmons que votre paiement de <strong>{formatCurrency(booking.totalAmountEur)}</strong> pour votre formation à l'école <strong>{booking.schoolName}</strong> a été traité et vérifié avec succès.
              </p>

              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 text-xs">
                <h4 className="font-bold text-slate-900 uppercase">Récapitulatif de la réservation #{booking.id}</h4>
                <div className="grid grid-cols-2 gap-2 text-slate-700">
                  <p><strong>École :</strong> {booking.schoolName}</p>
                  <p><strong>Programme :</strong> {booking.courseName}</p>
                  <p><strong>Durée :</strong> {booking.durationWeeks} semaines</p>
                  <p><strong>Date de début :</strong> {formatDate(booking.startDate)}</p>
                  <p><strong>Statut :</strong> <span className="text-emerald-600 font-bold">{booking.paymentStatus}</span></p>
                  <p><strong>Moyen de paiement :</strong> {booking.paymentMethod.toUpperCase()}</p>
                </div>
              </div>

              <p className="text-slate-600 leading-relaxed">
                Votre reçu officiel de paiement ainsi que votre attestation d'inscription préalable sont désormais téléchargeables depuis votre espace personnel.
              </p>
            </div>
          )}

          {/* Email Footer */}
          <div className="pt-6 border-t border-slate-100 text-center text-xs text-slate-400 space-y-1">
            <p><strong>Hello Ghana Ltd</strong> — Service Client & Accompagnement Étudiant</p>
            <p>Oxford Street, Osu, Accra, Ghana | WhatsApp : +233 54 987 6543</p>
          </div>

        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 text-center shrink-0">
          <button
            onClick={onClose}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl"
          >
            Fermer cet aperçu
          </button>
        </div>

      </div>
    </div>
  );
};
