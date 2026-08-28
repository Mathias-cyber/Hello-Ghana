import React, { useState } from 'react';
import { X, MapPin, Award, CheckCircle2, Home, BookOpen, Image as ImageIcon } from 'lucide-react';
import type { School } from '../../types';
import { RatingStars } from '../common/RatingStars';
import { MapView } from '../common/MapView';
import { formatCurrency } from '../../utils/formatters';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';

interface SchoolDetailModalProps {
  school: School | null;
  onClose: () => void;
}

export const SchoolDetailModal: React.FC<SchoolDetailModalProps> = ({ school, onClose }) => {
  const { t } = useLanguage();
  const { setBookingCourseTarget } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'gallery' | 'certificates' | 'location' | 'reviews'>('overview');
  const [activeLightboxImage, setActiveLightboxImage] = useState<string | null>(null);

  if (!school) return null;

  const handleBookCourse = (courseId: string) => {
    setBookingCourseTarget({ school, courseId });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden">
        
        {/* Header Photo & Banner */}
        <div className="relative h-64 sm:h-72 shrink-0 bg-slate-900">
          <img
            src={school.bannerImage}
            alt={school.name}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-slate-900/80 hover:bg-slate-900 text-white p-2.5 rounded-full backdrop-blur-md transition-colors border border-slate-700 z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Badges */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="bg-slate-900/90 text-amber-400 text-xs font-bold px-3.5 py-1.5 rounded-full border border-slate-700 shadow-md flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>{school.city} — {school.neighborhood}</span>
            </span>
            {school.verified && (
              <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Partenaire Certifié</span>
              </span>
            )}
          </div>

          {/* School Identity Header */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={school.logo}
                alt={school.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-4 border-white object-cover shadow-xl bg-white shrink-0"
              />
              <div className="text-white space-y-1">
                <h2 className="text-2xl sm:text-3xl font-extrabold font-heading">{school.name}</h2>
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <RatingStars rating={school.rating} count={school.reviewsCount} />
                  <span>•</span>
                  <span>{school.accreditation}</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-2xl text-white text-right hidden sm:block">
              <span className="text-[10px] text-slate-300 uppercase font-bold tracking-wider block">{t('school_from')}</span>
              <span className="text-xl font-extrabold font-heading text-amber-400">
                {formatCurrency(school.startingPriceEur)}
              </span>
              <span className="text-[11px] text-slate-300 font-medium"> / semaine</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-slate-100 border-b border-slate-200 px-6 flex items-center gap-2 overflow-x-auto shrink-0">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-3.5 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'overview' ? 'border-amber-500 text-slate-900 bg-white' : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('fiche_tab_overview')}
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-4 py-3.5 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'courses' ? 'border-amber-500 text-slate-900 bg-white' : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('fiche_tab_courses')} ({school.courses.length})
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`px-4 py-3.5 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'gallery' ? 'border-amber-500 text-slate-900 bg-white' : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('fiche_tab_gallery')} ({school.galleryImages.length})
          </button>
          <button
            onClick={() => setActiveTab('certificates')}
            className={`px-4 py-3.5 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'certificates' ? 'border-amber-500 text-slate-900 bg-white' : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('fiche_tab_certificates')}
          </button>
          <button
            onClick={() => setActiveTab('location')}
            className={`px-4 py-3.5 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'location' ? 'border-amber-500 text-slate-900 bg-white' : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('fiche_tab_location')}
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-4 py-3.5 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'reviews' ? 'border-amber-500 text-slate-900 bg-white' : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('fiche_tab_reviews')} ({school.testimonials.length})
          </button>
        </div>

        {/* Tab Body Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              
              {/* Quick Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                  <span className="text-[11px] text-slate-400 uppercase font-bold block">{t('fiche_founded')}</span>
                  <span className="text-lg font-bold text-slate-900 font-heading">{school.foundedYear}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                  <span className="text-[11px] text-slate-400 uppercase font-bold block">Capacité Campus</span>
                  <span className="text-lg font-bold text-slate-900 font-heading">{school.totalStudents} étudiants/an</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                  <span className="text-[11px] text-slate-400 uppercase font-bold block">{t('fiche_nationalities')}</span>
                  <span className="text-xs font-bold text-emerald-700">{school.internationalRatio}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                  <span className="text-[11px] text-slate-400 uppercase font-bold block">Accréditation</span>
                  <span className="text-xs font-bold text-slate-800 line-clamp-1">{school.accreditation}</span>
                </div>
              </div>

              {/* History & Mission */}
              <div className="space-y-3">
                <h3 className="text-lg font-extrabold text-slate-900 font-heading">À propos de cette école</h3>
                <p className="text-xs text-slate-700 leading-relaxed">{school.description}</p>
                <div className="bg-amber-50/60 p-5 rounded-2xl border border-amber-200/70 space-y-2">
                  <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider">Notre Histoire & Valeurs</h4>
                  <p className="text-xs text-amber-950 leading-relaxed">{school.history}</p>
                </div>
              </div>

              {/* Teaching Methods & Amenities */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-amber-500" />
                    {t('fiche_teaching_methods')}
                  </h4>
                  <ul className="space-y-2">
                    {school.teachingMethods.map((method, i) => (
                      <li key={i} className="text-xs text-slate-700 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{method}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <Home className="w-4 h-4 text-emerald-500" />
                    {t('fiche_amenities')}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {school.campusAmenities.map((amenity, i) => (
                      <span key={i} className="bg-white border border-slate-200 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-xl shadow-2xs">
                        ✓ {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* COURSES TAB */}
          {activeTab === 'courses' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 font-heading">Formations Disponibles</h3>
                  <p className="text-xs text-slate-500">Sélectionnez la formule correspondant à votre niveau et réservez votre place.</p>
                </div>
              </div>

              <div className="space-y-4">
                {school.courses.map((course) => (
                  <div
                    key={course.id}
                    className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
                  >
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-3">
                        <span className="bg-amber-500/10 text-amber-800 text-[11px] font-bold px-3 py-1 rounded-full uppercase border border-amber-200">
                          {course.category}
                        </span>
                        <span className="text-xs text-slate-500 font-semibold">
                          ⏱️ {course.hoursPerWeek}h / semaine
                        </span>
                      </div>

                      <h4 className="text-xl font-bold text-slate-900 font-heading">{course.name}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{course.description}</p>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                        <span>🎯 Niveau : <strong className="text-slate-800">{course.levelRequired}</strong></span>
                        <span>📜 Diplôme : <strong className="text-slate-800">{course.certificateAwarded}</strong></span>
                      </div>
                    </div>

                    {/* Price & Book Button */}
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 min-w-[240px] flex flex-col justify-between space-y-3 shrink-0">
                      <div>
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs text-slate-500">Scolarité :</span>
                          <span className="text-lg font-extrabold text-slate-900 font-heading">
                            {formatCurrency(course.tuitionFeePerWeekEur)} / sem
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1">
                          <span>Frais d'inscription uniques :</span>
                          <span className="font-bold text-slate-800">{formatCurrency(course.registrationFeeEur)}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleBookCourse(course.id)}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2"
                      >
                        <span>{t('fiche_book_now')}</span>
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* GALLERY TAB */}
          {activeTab === 'gallery' && (
            <div className="space-y-4">
              <h3 className="text-lg font-extrabold text-slate-900 font-heading">Galerie Photos du Campus</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {school.galleryImages.map((imgUrl, i) => (
                  <div
                    key={i}
                    onClick={() => setActiveLightboxImage(imgUrl)}
                    className="relative h-44 rounded-2xl overflow-hidden cursor-pointer group bg-slate-100 border border-slate-200"
                  >
                    <img
                      src={imgUrl}
                      alt={`Photo campus ${i + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CERTIFICATES TAB */}
          {activeTab === 'certificates' && (
            <div className="space-y-6">
              <h3 className="text-lg font-extrabold text-slate-900 font-heading">Certifications & Diplômes Délivrés</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {school.certificates.map((cert) => (
                  <div key={cert.id} className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                        <Award className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-slate-900 text-base font-heading">{cert.name}</h4>
                        <p className="text-xs text-amber-700 font-semibold">{cert.organization}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">{cert.description}</p>
                    <p className="text-xs font-semibold text-slate-800">
                      ⏱️ Durée minimale de formation requise : <span className="text-amber-600">{cert.minWeeksRequired} semaines</span>
                    </p>

                    {cert.sampleImageUrl && (
                      <div className="mt-2 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                        <img src={cert.sampleImageUrl} alt="Certificat exemple" className="w-full h-36 object-cover" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LOCATION TAB */}
          {activeTab === 'location' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 font-heading">Localisation de l'École</h3>
                  <p className="text-xs text-slate-500">📍 {school.address}</p>
                </div>
              </div>

              <MapView
                lat={school.lat}
                lng={school.lng}
                schoolName={school.name}
                address={school.address}
              />
            </div>
          )}

          {/* REVIEWS TAB */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <h3 className="text-lg font-extrabold text-slate-900 font-heading">Avis d'Anciens Étudiants</h3>
              <div className="space-y-4">
                {school.testimonials.map((t) => (
                  <div key={t.id} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src={t.studentPhoto} alt={t.studentName} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                          <h4 className="font-bold text-slate-900 text-xs font-heading">{t.studentName}</h4>
                          <p className="text-[11px] text-slate-500">{t.studentCountry}</p>
                        </div>
                      </div>
                      <RatingStars rating={t.rating} />
                    </div>
                    <p className="text-xs text-slate-700 italic">« {t.comment} »</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightboxImage && (
        <div className="fixed inset-0 z-60 bg-slate-950/95 flex items-center justify-center p-4">
          <button
            onClick={() => setActiveLightboxImage(null)}
            className="absolute top-6 right-6 text-white p-2 rounded-full bg-slate-800"
          >
            <X className="w-6 h-6" />
          </button>
          <img src={activeLightboxImage} alt="Fullscreen preview" className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain" />
        </div>
      )}
    </div>
  );
};
