import React, { useState } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { SearchFilter } from './components/home/SearchFilter';
import { FeaturedSchools } from './components/home/FeaturedSchools';
import { TrustPillars } from './components/home/TrustPillars';
import { HowItWorksSection } from './components/home/HowItWorksSection';
import { TestimonialSection } from './components/home/TestimonialSection';
import { FAQSection } from './components/home/FAQSection';

// Modals & Dynamic Views
import { SchoolDetailModal } from './components/schools/SchoolDetailModal';
import { SchoolCompareModal } from './components/schools/SchoolCompareModal';
import { BookingModal } from './components/booking/BookingModal';
import { ReceiptModal } from './components/booking/ReceiptModal';
import { EmailNotificationModal } from './components/booking/EmailNotificationModal';
import { Toast } from './components/common/Toast';

// Pages
import { HowItWorksPage } from './components/pages/HowItWorksPage';
import { AboutUsPage } from './components/pages/AboutUsPage';
import { ContactPage } from './components/pages/ContactPage';
import { CoursesPage } from './components/pages/CoursesPage';
import { FAQPage } from './components/pages/FAQPage';
import { AuthModal } from './components/auth/AuthModal';
import { UserDashboard } from './components/dashboard/UserDashboard';
import { BecomePartner } from './components/partner/BecomePartner';
import { AdminDashboard } from './components/admin/AdminDashboard';

import { AppProvider, useApp } from './context/AppContext';
import { LanguageProvider } from './context/LanguageContext';
import { School } from './types';
import { Scale } from 'lucide-react';

export function AppContent() {
  const {
    activeTab,
    selectedSchool,
    setSelectedSchool,
    bookingCourseTarget,
    setBookingCourseTarget,
    viewingReceiptBooking,
    setViewingReceiptBooking,
    emailPreviewModal,
    setEmailPreviewModal,
    toastNotification
  } = useApp();

  // Comparison State
  const [schoolsToCompare, setSchoolsToCompare] = useState<School[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  const handleRemoveCompare = (schoolId: string) => {
    setSchoolsToCompare(prev => prev.filter(s => s.id !== schoolId));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-900 selection:bg-amber-400 selection:text-slate-950">
      
      {/* Toast Popup Notification */}
      {toastNotification && (
        <Toast message={toastNotification.message} type={toastNotification.type} />
      )}

      {/* Main Header */}
      <Header />

      {/* Page Routing Body */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <Hero />
            <SearchFilter />
            <TrustPillars />
            <FeaturedSchools />
            <HowItWorksSection />
            <TestimonialSection />
            <FAQSection />
          </>
        )}

        {activeTab === 'schools' && (
          <div className="py-8">
            <SearchFilter />
            <FeaturedSchools />
          </div>
        )}

        {activeTab === 'courses' && <CoursesPage />}
        {activeTab === 'how-it-works' && <HowItWorksPage />}
        {activeTab === 'about' && <AboutUsPage />}
        {activeTab === 'testimonials' && (
          <div className="py-12 bg-white">
            <TestimonialSection />
          </div>
        )}
        {activeTab === 'faq' && <FAQPage />}
        {activeTab === 'contact' && <ContactPage />}
        {activeTab === 'login' && <AuthModal />}
        {activeTab === 'signup' && <AuthModal />}
        {activeTab === 'dashboard' && <UserDashboard />}
        {activeTab === 'devenir-partenaire' && <BecomePartner />}
        {activeTab === 'admin' && <AdminDashboard />}
      </main>

      {/* Footer */}
      <Footer />

      {/* FLOATING COMPARISON DRAWER BAR */}
      {schoolsToCompare.length > 0 && (
        <div className="fixed bottom-6 right-6 z-40 bg-slate-900 text-white rounded-2xl p-4 shadow-2xl border border-slate-700 flex items-center gap-4 animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-amber-400" />
            <span className="text-xs font-bold font-heading">
              {schoolsToCompare.length} école{schoolsToCompare.length > 1 ? 's' : ''} au comparateur
            </span>
          </div>
          <button
            onClick={() => setIsCompareModalOpen(true)}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs px-4 py-2 rounded-xl transition-all shadow-sm"
          >
            Comparer maintenant
          </button>
        </div>
      )}

      {/* SCHOOL DETAIL MODAL */}
      {selectedSchool && (
        <SchoolDetailModal
          school={selectedSchool}
          onClose={() => setSelectedSchool(null)}
        />
      )}

      {/* COMPARISON MODAL */}
      {isCompareModalOpen && (
        <SchoolCompareModal
          schoolsToCompare={schoolsToCompare}
          onClose={() => setIsCompareModalOpen(false)}
          onRemove={handleRemoveCompare}
        />
      )}

      {/* BOOKING FLOW MODAL */}
      {bookingCourseTarget && (
        <BookingModal
          school={bookingCourseTarget.school}
          courseId={bookingCourseTarget.courseId}
          onClose={() => setBookingCourseTarget(null)}
        />
      )}

      {/* RECEIPT VIEWER MODAL */}
      {viewingReceiptBooking && (
        <ReceiptModal
          booking={viewingReceiptBooking}
          onClose={() => setViewingReceiptBooking(null)}
        />
      )}

      {/* EMAIL PREVIEW SIMULATION MODAL */}
      {emailPreviewModal && emailPreviewModal.open && (
        <EmailNotificationModal
          data={emailPreviewModal}
          onClose={() => setEmailPreviewModal(null)}
        />
      )}

    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </LanguageProvider>
  );
}
