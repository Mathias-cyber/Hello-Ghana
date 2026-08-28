import React, { useState } from 'react';
import { CheckCircle2, Send, AlertCircle, Image as ImageIcon, Plus, Trash2, Camera } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { City } from '../../types';

export const BecomePartner: React.FC = () => {
  const { showToast, saveSchool } = useApp();
  const [submitted, setSubmitted] = useState(false);

  // General fields
  const [schoolName, setSchoolName] = useState('');
  const [managerName, setManagerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+233 ');
  const [city, setCity] = useState<City>('Accra');
  const [neighborhood, setNeighborhood] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [history, setHistory] = useState('');
  const [accreditation, setAccreditation] = useState('Ghana Education Service (GES)');
  const [startingPriceEur, setStartingPriceEur] = useState<number>(110);

  // Photos State
  const [logo, setLogo] = useState('https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=200&q=80');
  const [bannerImage, setBannerImage] = useState('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80');
  const [galleryImages, setGalleryImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80'
  ]);
  const [newGalleryInput, setNewGalleryInput] = useState('');

  const handleAddGalleryImage = () => {
    if (newGalleryInput.trim()) {
      setGalleryImages(prev => [...prev, newGalleryInput.trim()]);
      setNewGalleryInput('');
    }
  };

  const handleRemoveGalleryImage = (index: number) => {
    setGalleryImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create pending draft school
    const pendingSchool = {
      id: `school-pending-${Date.now()}`,
      name: schoolName,
      logo,
      bannerImage,
      galleryImages,
      city,
      neighborhood: neighborhood || 'Center',
      address: address || `${neighborhood}, ${city}, Ghana`,
      lat: 5.6037,
      lng: -0.1870,
      shortDescription: description.substring(0, 140) || 'Établissement de langue certifié au Ghana.',
      description: description || 'Présentation complète de l\'école.',
      history: history || 'Histoire de l\'établissement.',
      foundedYear: 2018,
      totalStudents: 350,
      internationalRatio: '85% d\'étudiants internationaux',
      teachingMethods: ['Méthode communicative directe', 'Ateliers d\'oral quotidiens'],
      campusAmenities: ['Wifi Gratuit', 'Salles climatisées', 'Résidence étudiante'],
      phone,
      email,
      accreditation,
      verified: false, // MANDATORY: FALSE UNTIL SUPER ADMIN APPROVES
      rating: 5.0,
      reviewsCount: 0,
      startingPriceEur,
      hasAccommodation: true,
      courses: [
        {
          id: `c-draft-${Date.now()}`,
          schoolId: `school-pending-${Date.now()}`,
          name: 'English General Standard',
          category: 'general' as const,
          description: 'Programme standard d\'apprentissage de l\'anglais.',
          minDurationWeeks: 4,
          maxDurationWeeks: 24,
          hoursPerWeek: 15,
          registrationFeeEur: 50,
          tuitionFeePerWeekEur: startingPriceEur,
          materialIncluded: true,
          examIncluded: false,
          certificateAwarded: 'Certificat GES',
          levelRequired: 'Tous niveaux',
          enrollmentRequirements: ['Passeport valide']
        }
      ],
      testimonials: [],
      certificates: []
    };

    saveSchool(pendingSchool);
    setSubmitted(true);
    showToast('Demande et photos enregistrées ! Votre dossier a été placé en attente de validation administrative.');
  };

  return (
    <div className="py-16 bg-slate-50 min-h-[85vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-4 py-1.5 rounded-full text-xs font-bold uppercase">
            🇬🇭 Espace Responsables d'Écoles au Ghana
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading">
            Inscrire votre école sur Hello Ghana
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Proposez votre établissement, ajoutez vos photos de campus et vos programmes. Votre dossier sera contrôlé par notre équipe avant sa publication officielle sur la plateforme.
          </p>
        </div>

        {submitted ? (
          <div className="bg-white rounded-3xl p-10 border border-slate-200 text-center space-y-4 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 font-heading">Dossier Transmis à l'Administration !</h2>
            <div className="bg-amber-50 p-5 rounded-2xl border border-amber-200 max-w-md mx-auto text-xs text-amber-950 leading-relaxed text-left space-y-2">
              <p className="font-bold text-amber-900">🔒 Statut actuel : EN ATTENTE DE VALIDATION</p>
              <p>Votre école et vos photos de campus ont été enregistrées avec succès. L'administrateur Hello Ghana examinera votre accréditation et la qualité des visuels avant de publier la fiche publiquement sous 24h.</p>
            </div>
            <button
              onClick={() => setSubmitted(false)}
              className="bg-slate-900 text-white text-xs font-bold px-6 py-3 rounded-xl"
            >
              Soumettre une autre école
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-8">
            
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-lg font-extrabold text-slate-900 font-heading">Formulaire d'Inscription École</h3>
              <p className="text-xs text-slate-500">Remplissez les détails de votre école et téléchargez vos photos de campus.</p>
            </div>

            {/* General Info */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">1. Informations Générales</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Nom de l'établissement *</label>
                  <input
                    type="text"
                    required
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="Ex: Ghana English Academy"
                    className="w-full bg-slate-50 border rounded-xl px-4 py-3 font-medium text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Nom du Responsable *</label>
                  <input
                    type="text"
                    required
                    value={managerName}
                    onChange={(e) => setManagerName(e.target.value)}
                    placeholder="Ex: Dr. Samuel Mensah"
                    className="w-full bg-slate-50 border rounded-xl px-4 py-3 font-medium text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Email Officiel *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admissions@ecole.edu.gh"
                    className="w-full bg-slate-50 border rounded-xl px-4 py-3 font-medium text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Téléphone Direct *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+233 24 123 4567"
                    className="w-full bg-slate-50 border rounded-xl px-4 py-3 font-medium text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Ville du Ghana *</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value as City)}
                    className="w-full bg-slate-50 border rounded-xl px-4 py-3 font-bold text-slate-900"
                  >
                    <option value="Accra">Accra</option>
                    <option value="Kumasi">Kumasi</option>
                    <option value="Cape Coast">Cape Coast</option>
                    <option value="Takoradi">Takoradi</option>
                    <option value="Tamale">Tamale</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Quartier *</label>
                  <input
                    type="text"
                    required
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                    placeholder="Ex: East Legon, Airport Residential..."
                    className="w-full bg-slate-50 border rounded-xl px-4 py-3 font-medium text-slate-900"
                  />
                </div>
              </div>
            </div>

            {/* PHOTOS MANAGEMENT FOR SCHOOL MANAGER */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-amber-500" />
                <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">2. Photos de l'École & du Campus</h4>
              </div>

              {/* Logo URL */}
              <div className="space-y-2 text-xs">
                <label className="font-bold text-slate-700">URL du Logo de l'École</label>
                <div className="flex gap-3 items-center">
                  <img src={logo} alt="Aperçu logo" className="w-12 h-12 rounded-xl object-cover border border-slate-200 bg-slate-100 shrink-0" />
                  <input
                    type="url"
                    value={logo}
                    onChange={(e) => setLogo(e.target.value)}
                    placeholder="https://domaine.com/logo.jpg"
                    className="w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900"
                  />
                </div>
              </div>

              {/* Banner Image URL */}
              <div className="space-y-2 text-xs">
                <label className="font-bold text-slate-700">Photo de Couverture Principale (Bannière)</label>
                <div className="space-y-2">
                  <input
                    type="url"
                    value={bannerImage}
                    onChange={(e) => setBannerImage(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900"
                  />
                  <div className="h-32 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                    <img src={bannerImage} alt="Aperçu bannière" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>

              {/* Gallery Photos */}
              <div className="space-y-3 text-xs">
                <label className="font-bold text-slate-700">Galerie de Photos du Campus (Salles de cours, résidence, bibliothèque)</label>
                
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={newGalleryInput}
                    onChange={(e) => setNewGalleryInput(e.target.value)}
                    placeholder="Coller l'URL d'une photo du campus..."
                    className="flex-1 bg-slate-50 border rounded-xl px-4 py-2.5 text-slate-900"
                  />
                  <button
                    type="button"
                    onClick={handleAddGalleryImage}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Ajouter photo</span>
                  </button>
                </div>

                {/* Thumbnails Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {galleryImages.map((imgUrl, index) => (
                    <div key={index} className="relative group h-24 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                      <img src={imgUrl} alt={`Campus ${index + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveGalleryImage(index)}
                        className="absolute top-1 right-1 bg-rose-600 text-white p-1 rounded-full opacity-90 hover:opacity-100"
                        title="Supprimer la photo"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Pricing & Description */}
            <div className="space-y-4 pt-4 border-t border-slate-100 text-xs">
              <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">3. Description & Tarifs</h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Prix de départ (€ par semaine) *</label>
                  <input
                    type="number"
                    required
                    value={startingPriceEur}
                    onChange={(e) => setStartingPriceEur(Number(e.target.value))}
                    className="w-full bg-slate-50 border rounded-xl px-4 py-3 font-bold text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Accréditation Officielle *</label>
                  <input
                    type="text"
                    required
                    value={accreditation}
                    onChange={(e) => setAccreditation(e.target.value)}
                    placeholder="Ex: GES (Ghana Education Service)"
                    className="w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Présentation Complète de l'Établissement *</label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Décrivez les salles de classe, les méthodes d'enseignement, l'ambiance et l'environnement..."
                  className="w-full bg-slate-50 border rounded-xl p-4 text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Histoire de l'École & Valeurs</label>
                <textarea
                  rows={3}
                  value={history}
                  onChange={(e) => setHistory(e.target.value)}
                  placeholder="Parcours des fondateurs, vision et réussites des anciens étudiants..."
                  className="w-full bg-slate-50 border rounded-xl p-4 text-slate-900"
                />
              </div>
            </div>

            {/* Validation Notice */}
            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex items-start gap-3 text-xs text-amber-950">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <p>
                <strong>Sécurité & Contrôle Qualité :</strong> Votre demande d'inscription et l'ensemble de vos photos seront vérifiées par l'équipe administrative de Hello Ghana avant toute publication publique sur la plateforme.
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4 text-amber-400" />
              <span>Soumettre ma demande d'inscription avec les photos</span>
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
