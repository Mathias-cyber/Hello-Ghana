import { jsPDF } from 'jspdf';
import type { Booking, SiteSettings } from '../types';
import { formatDate, formatCurrency } from './formatters';

export const generateBookingReceiptPDF = (booking: Booking, _settings?: SiteSettings) => {
  const doc = new jsPDF();

  // Header Colors & Style
  doc.setFillColor(15, 23, 42); // Slate 900
  doc.rect(0, 0, 210, 40, 'F');

  // Title
  doc.setTextColor(245, 158, 11); // Ghana Gold
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('HELLO GHANA', 14, 20);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Your English journey starts in Ghana', 14, 28);
  doc.text('REÇU OFFICIEL DE PAIEMENT', 145, 20);
  doc.text(`Réf: ${booking.id}`, 145, 28);

  // Metadata Block
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('INFORMATIONS CLIENT', 14, 52);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Nom complet : ${booking.studentName}`, 14, 60);
  doc.text(`Email : ${booking.studentEmail}`, 14, 66);
  doc.text(`Téléphone : ${booking.studentPhone}`, 14, 72);
  doc.text(`Pays de résidence : ${booking.studentCountry}`, 14, 78);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('ÉTABLISSEMENT & FORMATION', 110, 52);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`École : ${booking.schoolName}`, 110, 60);
  doc.text(`Formation : ${booking.courseName}`, 110, 66);
  doc.text(`Durée : ${booking.durationWeeks} semaines`, 110, 72);
  doc.text(`Date de début : ${formatDate(booking.startDate)}`, 110, 78);

  // Table Header
  doc.setFillColor(241, 245, 249);
  doc.rect(14, 90, 182, 10, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(51, 65, 85);
  doc.text('Description du service', 20, 96.5);
  doc.text('Montant (€)', 160, 96.5);

  // Line items
  let y = 108;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(30, 41, 59);
  
  // Registration Fee
  doc.text('Frais d\'inscription uniques Hello Ghana', 20, y);
  doc.text(formatCurrency(booking.registrationFeeEur), 160, y);
  y += 8;

  // Tuition Fee
  doc.text(`Frais de scolarité (${booking.durationWeeks} sem. x ${formatCurrency(booking.tuitionFeeEur / booking.durationWeeks)})`, 20, y);
  doc.text(formatCurrency(booking.tuitionFeeEur), 160, y);
  y += 8;

  // Accommodation
  if (booking.accommodationOption !== 'none') {
    doc.text(`Hébergement (${booking.accommodationOption})`, 20, y);
    doc.text(formatCurrency(booking.accommodationFeeEur), 160, y);
    y += 8;
  }

  // Divider
  doc.setDrawColor(203, 213, 225);
  doc.line(14, y + 4, 196, y + 4);
  y += 12;

  // Total Box
  doc.setFillColor(248, 250, 252);
  doc.rect(110, y, 86, 24, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('MONTANT TOTAL :', 114, y + 10);
  doc.setTextColor(16, 185, 129); // Emerald
  doc.setFontSize(14);
  doc.text(formatCurrency(booking.totalAmountEur), 114, y + 18);

  // Status Stamp
  doc.setDrawColor(16, 185, 129);
  doc.setFillColor(236, 253, 245);
  doc.roundedRect(14, y + 2, 80, 20, 3, 3, 'FD');
  doc.setTextColor(16, 185, 129);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text(`STATUT : ${booking.paymentStatus.toUpperCase()}`, 20, y + 14);

  // Footer & Disclaimer
  y += 45;
  doc.setDrawColor(226, 232, 240);
  doc.line(14, y, 196, y);

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('Hello Ghana Ltd — Oxford Street, Osu, Accra, Ghana | Email: contact@helloghana.com', 14, y + 8);
  doc.text('Ce reçu atteste du paiement officiel enregistré sur la plateforme Hello Ghana.', 14, y + 13);
  doc.text(`Moyen de paiement utilisé : ${booking.paymentMethod.toUpperCase()} | Réf transaction : ${booking.paymentReference || 'N/A'}`, 14, y + 18);

  // Save PDF
  doc.save(`Recu-HelloGhana-${booking.id}.pdf`);
};
