import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/formatters';
import { Clock, ArrowRight, Building } from 'lucide-react';

export const CoursesPage: React.FC = () => {
  const { schools, setSelectedSchool, setBookingCourseTarget } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  // Extract all courses with school parent details
  const allCoursesWithSchool = schools.flatMap(s => 
    s.courses.map(c => ({ course: c, school: s }))
  );

  const filtered = allCoursesWithSchool.filter(item => {
    if (selectedCategory && item.course.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="py-16 bg-slate-50 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-extrabold text-amber-600 uppercase tracking-wider bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Programmes d'Études Certifiés
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Toutes les Formations d'Anglais au Ghana
          </h1>
          <p className="text-sm text-slate-600">
            Comparez les programmes d'anglais général, intensif, des affaires et de préparation aux examens TOEFL/IELTS.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => setSelectedCategory('')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === '' ? 'bg-slate-900 text-amber-400 shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Toutes les Formations ({allCoursesWithSchool.length})
          </button>
          <button
            onClick={() => setSelectedCategory('general')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === 'general' ? 'bg-slate-900 text-amber-400 shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Anglais Général
          </button>
          <button
            onClick={() => setSelectedCategory('intensive')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === 'intensive' ? 'bg-slate-900 text-amber-400 shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Anglais Intensif
          </button>
          <button
            onClick={() => setSelectedCategory('business')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === 'business' ? 'bg-slate-900 text-amber-400 shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Business & Executive
          </button>
          <button
            onClick={() => setSelectedCategory('exam_prep')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === 'exam_prep' ? 'bg-slate-900 text-amber-400 shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Prépa TOEFL / IELTS
          </button>
          <button
            onClick={() => setSelectedCategory('beginners')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === 'beginners' ? 'bg-slate-900 text-amber-400 shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Débutants complets
          </button>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(({ course, school }) => (
            <div key={`${school.id}-${course.id}`} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between space-y-4">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="bg-amber-50 text-amber-900 border border-amber-200 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full">
                    {course.category}
                  </span>
                  <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {course.hoursPerWeek}h / sem
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 font-heading leading-snug">{course.name}</h3>

                <div 
                  onClick={() => setSelectedSchool(school)}
                  className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700 hover:text-amber-600 transition-colors"
                >
                  <Building className="w-3.5 h-3.5 text-amber-500" />
                  <span>{school.name} ({school.city})</span>
                </div>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{course.description}</p>

                <div className="pt-2 text-[11px] text-slate-500 space-y-1">
                  <p>📜 Diplôme : <strong className="text-slate-800">{course.certificateAwarded}</strong></p>
                  <p>🎯 Niveau requis : <strong className="text-slate-800">{course.levelRequired}</strong></p>
                </div>
              </div>

              {/* Price & CTA */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Scolarité</span>
                  <span className="text-lg font-extrabold text-slate-900 font-heading">
                    {formatCurrency(course.tuitionFeePerWeekEur)} <span className="text-xs text-slate-500 font-medium">/ sem</span>
                  </span>
                </div>

                <button
                  onClick={() => setBookingCourseTarget({ school, courseId: course.id })}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-all flex items-center gap-1.5"
                >
                  <span>Réserver</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
