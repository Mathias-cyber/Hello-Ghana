import React from 'react';
import { X, Check, Minus, GraduationCap } from 'lucide-react';
import type { School } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { useApp } from '../../context/AppContext';

interface SchoolCompareModalProps {
  schoolsToCompare: School[];
  onClose: () => void;
  onRemove: (schoolId: string) => void;
}

export const SchoolCompareModal: React.FC<SchoolCompareModalProps> = ({
  schoolsToCompare,
  onClose,
  onRemove,
}) => {
  const { setSelectedSchool } = useApp();

  if (schoolsToCompare.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold font-heading">Comparateur d'Écoles de Langue au Ghana</h2>
              <p className="text-xs text-slate-400">Comparez les tarifs, services et diplômes pour faire le meilleur choix.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Table Container */}
        <div className="p-6 overflow-x-auto overflow-y-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="p-4 bg-slate-50 w-1/4 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Critères de Comparaison
                </th>
                {schoolsToCompare.map((s) => (
                  <th key={s.id} className="p-4 w-1/4 text-center align-top relative border-l border-slate-100">
                    <button
                      onClick={() => onRemove(s.id)}
                      className="absolute top-2 right-2 text-slate-400 hover:text-rose-500 p-1"
                      title="Retirer du comparateur"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <img src={s.logo} alt={s.name} className="w-14 h-14 rounded-xl mx-auto border object-cover mb-2" />
                    <h3 className="font-extrabold text-slate-900 text-sm font-heading">{s.name}</h3>
                    <p className="text-xs text-amber-600 font-semibold">{s.city} ({s.neighborhood})</p>
                    <button
                      onClick={() => {
                        onClose();
                        setSelectedSchool(s);
                      }}
                      className="mt-3 w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2 rounded-xl"
                    >
                      Voir l'école
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              
              {/* Prix à partir de */}
              <tr>
                <td className="p-4 bg-slate-50 font-bold text-slate-700">Prix à partir de</td>
                {schoolsToCompare.map((s) => (
                  <td key={s.id} className="p-4 text-center font-extrabold text-slate-900 text-sm border-l border-slate-100">
                    {formatCurrency(s.startingPriceEur)} <span className="text-[11px] font-normal text-slate-500">/ sem</span>
                  </td>
                ))}
              </tr>

              {/* Note globale */}
              <tr>
                <td className="p-4 bg-slate-50 font-bold text-slate-700">Note & Avis</td>
                {schoolsToCompare.map((s) => (
                  <td key={s.id} className="p-4 text-center border-l border-slate-100">
                    <span className="font-bold text-amber-600 text-sm">⭐ {s.rating} / 5</span>
                    <p className="text-[11px] text-slate-400">({s.reviewsCount} avis vérifiés)</p>
                  </td>
                ))}
              </tr>

              {/* Formations disponibles */}
              <tr>
                <td className="p-4 bg-slate-50 font-bold text-slate-700">Nombre de Formations</td>
                {schoolsToCompare.map((s) => (
                  <td key={s.id} className="p-4 text-center font-semibold text-slate-800 border-l border-slate-100">
                    {s.courses.length} programmes disponibles
                  </td>
                ))}
              </tr>

              {/* Hébergement */}
              <tr>
                <td className="p-4 bg-slate-50 font-bold text-slate-700">Hébergement sur place</td>
                {schoolsToCompare.map((s) => (
                  <td key={s.id} className="p-4 text-center border-l border-slate-100">
                    {s.hasAccommodation ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-full">
                        <Check className="w-3.5 h-3.5" /> Disponible
                      </span>
                    ) : (
                      <span className="text-slate-400 flex items-center justify-center gap-1">
                        <Minus className="w-3.5 h-3.5" /> Non proposé
                      </span>
                    )}
                  </td>
                ))}
              </tr>

              {/* Certifications */}
              <tr>
                <td className="p-4 bg-slate-50 font-bold text-slate-700">Accréditation & Certificat</td>
                {schoolsToCompare.map((s) => (
                  <td key={s.id} className="p-4 text-center border-l border-slate-100 text-slate-700 leading-snug">
                    {s.accreditation}
                  </td>
                ))}
              </tr>

              {/* Ratio international */}
              <tr>
                <td className="p-4 bg-slate-50 font-bold text-slate-700">Profil des étudiants</td>
                {schoolsToCompare.map((s) => (
                  <td key={s.id} className="p-4 text-center border-l border-slate-100 font-medium text-slate-700">
                    {s.internationalRatio}
                  </td>
                ))}
              </tr>

              {/* Équipements */}
              <tr>
                <td className="p-4 bg-slate-50 font-bold text-slate-700">Équipements du campus</td>
                {schoolsToCompare.map((s) => (
                  <td key={s.id} className="p-4 border-l border-slate-100 space-y-1">
                    {s.campusAmenities.map((am, idx) => (
                      <div key={idx} className="text-[11px] text-slate-600 flex items-center justify-center gap-1">
                        <Check className="w-3 h-3 text-amber-500" />
                        <span>{am}</span>
                      </div>
                    ))}
                  </td>
                ))}
              </tr>

            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};
