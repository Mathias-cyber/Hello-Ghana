import React from 'react';
import { X, Download, CheckCircle2, FileText, Mail, ShieldCheck, Printer } from 'lucide-react';
import { Booking } from '../../types';
import { generateBookingReceiptPDF } from '../../utils/pdfGenerator';
import { formatDate, formatCurrency } from '../../utils/formatters';
import { useApp } from '../../context/AppContext';

interface ReceiptModalProps {
  booking: Booking | null;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ booking, onClose }) => {
  const { siteSettings, setEmailPreviewModal } = useApp();

  if (!booking) return null;

  const handleDownloadPDF = () => {
    generateBookingReceiptPDF(booking, siteSettings);
  };

  const handleOpenEmailPreview = () => {
    setEmailPreviewModal({ open: true, type: 'receipt', booking });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold font-heading">Reçu Officiel de Paiement — Hello Ghana</h2>
              <p className="text-xs text-slate-400">Réf : {booking.id}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Receipt Visual Container */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-slate-50">
          
          {/* Paper Style Printable Box */}
          <div id="printable-receipt" className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 font-sans">
            
            {/* Logo & Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <h1 className="text-xl font-extrabold text-slate-900 tracking-tight font-heading">HELLO GHANA</h1>
                <p className="text-xs text-slate-500 font-medium">Your English journey starts in Ghana</p>
                <p className="text-[11px] text-slate-400">Accra — Oxford Street, Osu, Ghana</p>
              </div>

              <div className="text-left sm:text-right">
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full inline-block">
                  ✓ {booking.paymentStatus.toUpperCase()}
                </span>
                <p className="text-xs text-slate-500 mt-1 font-semibold">Date : {formatDate(booking.createdAt)}</p>
                <p className="text-xs text-slate-500">N° Réservation : <strong className="text-slate-900">{booking.id}</strong></p>
              </div>
            </div>

            {/* Student & School Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
              <div className="space-y-1">
                <span className="font-bold text-slate-400 uppercase tracking-wider block">Client / Étudiant</span>
                <p className="font-bold text-slate-900 text-sm">{booking.studentName}</p>
                <p className="text-slate-600">Email : {booking.studentEmail}</p>
                <p className="text-slate-600">Tél : {booking.studentPhone}</p>
                <p className="text-slate-600">Pays : {booking.studentCountry}</p>
              </div>

              <div className="space-y-1">
                <span className="font-bold text-slate-400 uppercase tracking-wider block">Établissement & Formation</span>
                <p className="font-bold text-slate-900 text-sm">{booking.schoolName}</p>
                <p className="text-slate-600">Programme : {booking.courseName}</p>
                <p className="text-slate-600">Durée : {booking.durationWeeks} semaines</p>
                <p className="text-slate-600">Début : {formatDate(booking.startDate)}</p>
              </div>
            </div>

            {/* Table Line Items */}
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-xs">
                <thead className="bg-slate-100 border-b border-slate-200">
                  <tr>
                    <th className="p-3 text-left font-bold text-slate-700">Service Réserve</th>
                    <th className="p-3 text-right font-bold text-slate-700">Montant</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  <tr>
                    <td className="p-3">Frais d'inscription uniques Hello Ghana</td>
                    <td className="p-3 text-right font-semibold">{formatCurrency(booking.registrationFeeEur)}</td>
                  </tr>
                  <tr>
                    <td className="p-3">Frais de scolarité ({booking.durationWeeks} semaines)</td>
                    <td className="p-3 text-right font-semibold">{formatCurrency(booking.tuitionFeeEur)}</td>
                  </tr>
                  {booking.accommodationOption !== 'none' && (
                    <tr>
                      <td className="p-3">Hébergement ({booking.accommodationOption})</td>
                      <td className="p-3 text-right font-semibold">{formatCurrency(booking.accommodationFeeEur)}</td>
                    </tr>
                  )}
                </tbody>
              </table>

              <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-between font-extrabold text-sm">
                <span className="text-slate-900">TOTAL PAYÉ :</span>
                <span className="text-emerald-600 text-lg">{formatCurrency(booking.totalAmountEur)}</span>
              </div>
            </div>

            {/* Payment Details Footer */}
            <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
              <p>Moyen de paiement utilisé : <strong className="text-slate-800 uppercase">{booking.paymentMethod}</strong></p>
              <p>Référence transaction : <strong className="text-slate-800">{booking.paymentReference || 'N/A'}</strong></p>
              <p className="italic text-slate-400 pt-1">
                Ce reçu officiel est généré automatiquement par Hello Ghana Ltd. Il fait foi pour l'inscription définitive auprès de l'école.
              </p>
            </div>

          </div>

        </div>

        {/* Bottom Actions */}
        <div className="p-6 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            onClick={handleOpenEmailPreview}
            className="flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-slate-900 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50"
          >
            <Mail className="w-4 h-4 text-amber-500" />
            <span>Voir l'email automatique envoyé</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>Télécharger mon reçu (PDF)</span>
          </button>
        </div>

      </div>
    </div>
  );
};
