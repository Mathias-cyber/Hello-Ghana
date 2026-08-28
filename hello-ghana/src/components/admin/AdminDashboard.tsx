import React, { useState } from 'react';
import type { School, Booking, SiteSettings, BookingStatus } from '../../types';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/formatters';
import { Shield, Plus, Edit, Trash2, CheckCircle2, Save, AlertTriangle, Image as ImageIcon, Camera } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    schools,
    bookings,
    siteSettings,
    saveSchool,
    deleteSchool,
    updateBookingStatus,
    updateSiteSettings,
    showToast,
    setViewingReceiptBooking
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'schools' | 'pending' | 'bookings' | 'settings'>('overview');
  
  // School Modal/Editor State
  const [editingSchool, setEditingSchool] = useState<School | null>(null);
  const [isNewSchool, setIsNewSchool] = useState(false);

  // New Gallery Image input field in modal editor
  const [newGalleryUrl, setNewGalleryUrl] = useState('');

  // Settings Form State
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(siteSettings);

  // Filter Pending Partner Schools vs Active Schools
  const pendingSchools = schools.filter(s => !s.verified);
  const activeSchools = schools.filter(s => s.verified);

  // Calculate total revenue
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.paymentStatus === 'Confirmée' ? b.totalAmountEur : 0), 0);

  // Save Site Settings
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings(settingsForm);
  };

  // Handle Save School Form (Admin)
  const handleSaveSchoolForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSchool) {
      saveSchool(editingSchool);
      setEditingSchool(null);
    }
  };

  // Approve Pending Partner School
  const handleApproveSchool = (school: School) => {
    const updated = { ...school, verified: true };
    saveSchool(updated);
    showToast(`École "${school.name}" approuvée et publiée publiquement sur Hello Ghana !`);
  };

  // Add Gallery Image to editing school
  const handleAddGalleryImageToSchool = () => {
    if (editingSchool && newGalleryUrl.trim()) {
      setEditingSchool({
        ...editingSchool,
        galleryImages: [...editingSchool.galleryImages, newGalleryUrl.trim()]
      });
      setNewGalleryUrl('');
    }
  };

  // Remove Gallery Image from editing school
  const handleRemoveGalleryImageFromSchool = (index: number) => {
    if (editingSchool) {
      setEditingSchool({
        ...editingSchool,
        galleryImages: editingSchool.galleryImages.filter((_, i) => i !== index)
      });
    }
  };

  // Create Blank School
  const handleCreateNewSchool = () => {
    const blank: School = {
      id: `school-${Date.now()}`,
      name: 'Nouvelle École Ghana',
      logo: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=200&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
      galleryImages: [
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80'
      ],
      city: 'Accra',
      neighborhood: 'East Legon',
      address: '10 Lagos Avenue, East Legon, Accra',
      lat: 5.6037,
      lng: -0.1870,
      shortDescription: 'Nouvel établissement certifié au Ghana.',
      description: 'Description complète du campus, des salles de cours et des professeurs.',
      history: 'Histoire et valeurs de l\'école.',
      foundedYear: 2021,
      totalStudents: 400,
      internationalRatio: '85% d\'étudiants internationaux',
      teachingMethods: ['Pratique orale intensive'],
      campusAmenities: ['Wifi Gratuit', 'Résidence'],
      phone: '+233 24 000 0000',
      email: 'info@ecole.edu.gh',
      accreditation: 'Accréditation GES (Ghana Education Service)',
      verified: true,
      rating: 4.9,
      reviewsCount: 1,
      startingPriceEur: 120,
      hasAccommodation: true,
      courses: [
        {
          id: `c-${Date.now()}`,
          schoolId: `school-${Date.now()}`,
          name: 'English General Standard',
          category: 'general',
          description: 'Programme standard d\'anglais général.',
          minDurationWeeks: 4,
          maxDurationWeeks: 24,
          hoursPerWeek: 15,
          registrationFeeEur: 50,
          tuitionFeePerWeekEur: 120,
          materialIncluded: true,
          examIncluded: false,
          certificateAwarded: 'Certificat d\'Anglais GES',
          levelRequired: 'Tous niveaux',
          enrollmentRequirements: ['Passeport valide']
        }
      ],
      testimonials: [],
      certificates: []
    };
    setIsNewSchool(true);
    setEditingSchool(blank);
  };

  return (
    <div className="py-10 bg-slate-900 text-slate-100 min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top CMS Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 font-extrabold flex items-center justify-center text-xl shadow-lg">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold font-heading text-white">Panneau Super-Administrateur</h1>
                <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[10px] font-bold uppercase px-2.5 py-0.5 rounded">
                  ACCÈS CMS INTEGRAL
                </span>
              </div>
              <p className="text-xs text-slate-400">Modération des demandes, validation des photos et gestion des écoles — Hello Ghana CMS</p>
            </div>
          </div>

          <button
            onClick={handleCreateNewSchool}
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs px-5 py-3 rounded-xl shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Ajouter une Nouvelle École</span>
          </button>
        </div>

        {/* CMS Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'overview' ? 'bg-amber-500 text-slate-950 shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            📊 Vue Générale
          </button>
          <button
            onClick={() => setActiveTab('schools')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'schools' ? 'bg-amber-500 text-slate-950 shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🏫 Gestion des Écoles ({activeSchools.length})
          </button>
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap relative ${
              activeTab === 'pending' ? 'bg-amber-500 text-slate-950 shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            ⏳ File de Modération ({pendingSchools.length})
            {pendingSchools.length > 0 && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full animate-ping" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'bookings' ? 'bg-amber-500 text-slate-950 shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            💳 Réservations & Paiements ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'settings' ? 'bg-amber-500 text-slate-950 shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            ⚙️ Paramètres & WhatsApp
          </button>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700 space-y-2">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Écoles Publiées</span>
                <span className="text-3xl font-extrabold text-white font-heading">{activeSchools.length}</span>
                <p className="text-xs text-emerald-400">Actives et visibles publiquement</p>
              </div>

              <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700 space-y-2">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Demandes en Attente</span>
                <span className="text-3xl font-extrabold text-amber-400 font-heading">{pendingSchools.length}</span>
                <p className="text-xs text-amber-400">Soumises par les écoles partenaires</p>
              </div>

              <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700 space-y-2">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Réservations Totales</span>
                <span className="text-3xl font-extrabold text-white font-heading">{bookings.length}</span>
                <p className="text-xs text-slate-400">Étudiants enregistrés</p>
              </div>

              <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700 space-y-2">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Volume des Ventes</span>
                <span className="text-3xl font-extrabold text-emerald-400 font-heading">{formatCurrency(totalRevenue)}</span>
                <p className="text-xs text-slate-400">Réservations confirmées</p>
              </div>
            </div>

            {pendingSchools.length > 0 && (
              <div className="bg-amber-500/10 border border-amber-500/30 p-5 rounded-3xl flex items-center justify-between">
                <div className="flex items-center gap-3 text-amber-400 text-xs font-bold">
                  <AlertTriangle className="w-5 h-5" />
                  <span>Vous avez {pendingSchools.length} établissement(s) en attente de modération administrative.</span>
                </div>
                <button
                  onClick={() => setActiveTab('pending')}
                  className="bg-amber-500 text-slate-950 text-xs font-bold px-4 py-2 rounded-xl"
                >
                  Examiner les demandes
                </button>
              </div>
            )}
          </div>
        )}

        {/* SCHOOLS MANAGER TAB */}
        {activeTab === 'schools' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-white font-heading">Catalogue des Écoles Publiées ({activeSchools.length})</h2>
              <button
                onClick={handleCreateNewSchool}
                className="bg-amber-500 text-slate-950 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter une École</span>
              </button>
            </div>

            <div className="bg-slate-800 rounded-3xl border border-slate-700 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Logo & Nom</th>
                    <th className="p-4">Ville</th>
                    <th className="p-4">Photos Campus</th>
                    <th className="p-4">Prix Min</th>
                    <th className="p-4">Statut</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/80 text-slate-200">
                  {activeSchools.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-700/50">
                      <td className="p-4 flex items-center gap-3">
                        <img src={s.logo} alt={s.name} className="w-10 h-10 rounded-xl object-cover border border-slate-700 shrink-0" />
                        <div>
                          <p className="font-bold text-white text-sm font-heading">{s.name}</p>
                          <p className="text-[11px] text-slate-400">{s.accreditation}</p>
                        </div>
                      </td>
                      <td className="p-4 font-semibold text-amber-400">{s.city} ({s.neighborhood})</td>
                      <td className="p-4">
                        <span className="bg-slate-900 border border-slate-700 px-2.5 py-1 rounded-lg text-slate-300 font-bold flex items-center gap-1.5 w-fit">
                          <Camera className="w-3.5 h-3.5 text-amber-400" />
                          {s.galleryImages.length} photos
                        </span>
                      </td>
                      <td className="p-4 font-extrabold text-emerald-400">{formatCurrency(s.startingPriceEur)}/sem</td>
                      <td className="p-4">
                        <span className="bg-emerald-500/20 text-emerald-400 font-bold px-2.5 py-1 rounded-full text-[11px]">
                          ✓ Publié
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => { setIsNewSchool(false); setEditingSchool(s); }}
                          className="bg-slate-700 hover:bg-slate-600 text-white p-2 rounded-xl text-xs font-bold inline-flex items-center gap-1"
                        >
                          <Edit className="w-3.5 h-3.5" /> Éditer (Photos & Infos)
                        </button>
                        <button
                          onClick={() => { if (confirm(`Supprimer l'école ${s.name} ?`)) deleteSchool(s.id); }}
                          className="bg-rose-500/20 hover:bg-rose-500/40 text-rose-300 p-2 rounded-xl text-xs font-bold"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PENDING APPROVALS TAB */}
        {activeTab === 'pending' && (
          <div className="space-y-6">
            <h2 className="text-lg font-extrabold text-white font-heading">File de Modération — Demandes des Responsables d'Écoles</h2>

            {pendingSchools.length > 0 ? (
              <div className="space-y-6">
                {pendingSchools.map((s) => (
                  <div key={s.id} className="bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-700 space-y-6">
                    
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-700">
                      <div className="flex items-center gap-4">
                        <img src={s.logo} alt={s.name} className="w-14 h-14 rounded-2xl object-cover border border-slate-600 shrink-0" />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="bg-amber-500 text-slate-950 text-[10px] font-bold uppercase px-2 py-0.5 rounded">En Attente de Validation</span>
                            <span className="text-xs text-slate-400">Ville : {s.city} ({s.neighborhood})</span>
                          </div>
                          <h3 className="text-xl font-bold text-white font-heading">{s.name}</h3>
                          <p className="text-xs text-amber-400 font-semibold">Accréditation : {s.accreditation}</p>
                        </div>
                      </div>

                      {/* Approval Actions */}
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleApproveSchool(s)}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold px-5 py-3 rounded-xl shadow-md flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Approuver & Publier sur le site</span>
                        </button>

                        <button
                          onClick={() => { setIsNewSchool(false); setEditingSchool(s); }}
                          className="bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold px-3.5 py-3 rounded-xl flex items-center gap-1"
                        >
                          <Edit className="w-3.5 h-3.5" /> Éditer photos
                        </button>

                        <button
                          onClick={() => { if (confirm("Rejeter cette demande ?")) deleteSchool(s.id); }}
                          className="bg-rose-600/30 hover:bg-rose-600 text-rose-300 hover:text-white text-xs font-bold px-3.5 py-3 rounded-xl"
                        >
                          Refuser
                        </button>
                      </div>
                    </div>

                    {/* Submitted Photos Preview */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                        <Camera className="w-4 h-4 text-amber-400" />
                        Photos de campus soumises par le responsable ({s.galleryImages.length} photos)
                      </h4>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="relative h-28 rounded-2xl overflow-hidden border border-amber-500/50">
                          <img src={s.bannerImage} alt="Bannière" className="w-full h-full object-cover" />
                          <span className="absolute bottom-1 left-1 bg-amber-500 text-slate-950 text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                            Bannière principale
                          </span>
                        </div>
                        {s.galleryImages.map((imgUrl, i) => (
                          <div key={i} className="h-28 rounded-2xl overflow-hidden border border-slate-700 bg-slate-900">
                            <img src={imgUrl} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* School Description */}
                    <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-700/80 text-xs text-slate-300 space-y-1">
                      <p><strong>Description :</strong> {s.description}</p>
                      <p><strong>Contact responsable :</strong> {s.phone} | {s.email}</p>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-slate-800 p-12 rounded-3xl border border-slate-700 text-center space-y-2 text-slate-400">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <p className="text-sm font-bold text-white">Aucune demande en attente de modération.</p>
                <p className="text-xs">Toutes les demandes ont été traitées.</p>
              </div>
            )}
          </div>
        )}

        {/* BOOKINGS MANAGER TAB */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            <h2 className="text-lg font-extrabold text-white font-heading">Journal des Réservations ({bookings.length})</h2>

            <div className="bg-slate-800 rounded-3xl border border-slate-700 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Réf</th>
                    <th className="p-4">Étudiant</th>
                    <th className="p-4">École & Cours</th>
                    <th className="p-4">Montant</th>
                    <th className="p-4">Moyen Paiement</th>
                    <th className="p-4">Statut</th>
                    <th className="p-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/80 text-slate-200">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-700/50">
                      <td className="p-4 font-bold text-amber-400">{b.id}</td>
                      <td className="p-4">
                        <p className="font-bold text-white">{b.studentName}</p>
                        <p className="text-[11px] text-slate-400">{b.studentEmail}</p>
                      </td>
                      <td className="p-4">
                        <p className="font-bold text-white">{b.schoolName}</p>
                        <p className="text-[11px] text-slate-400">{b.courseName} ({b.durationWeeks} sem)</p>
                      </td>
                      <td className="p-4 font-extrabold text-emerald-400">{formatCurrency(b.totalAmountEur)}</td>
                      <td className="p-4 uppercase font-semibold text-slate-300">{b.paymentMethod}</td>
                      <td className="p-4">
                        <select
                          value={b.paymentStatus}
                          onChange={(e) => updateBookingStatus(b.id, e.target.value as BookingStatus)}
                          className="bg-slate-900 border border-slate-600 rounded-lg px-2.5 py-1 text-xs font-bold text-white"
                        >
                          <option value="Confirmée">Confirmée</option>
                          <option value="Paiement en cours">Paiement en cours</option>
                          <option value="En attente">En attente</option>
                          <option value="Annulée">Annulée</option>
                          <option value="Terminée">Terminée</option>
                        </select>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => setViewingReceiptBooking(b)}
                          className="bg-slate-700 hover:bg-slate-600 text-white px-3 py-1.5 rounded-xl font-bold text-xs"
                        >
                          Voir Reçu
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="bg-slate-800 p-8 rounded-3xl border border-slate-700 space-y-6 max-w-3xl">
            <h2 className="text-lg font-extrabold text-white font-heading">Paramètres Généraux du Site & Coordonnées Officieuses</h2>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-amber-400 block mb-1">Numéro WhatsApp Officiel (Configurable)</label>
                <input
                  type="text"
                  value={settingsForm.officialWhatsAppNumber}
                  onChange={(e) => setSettingsForm(prev => ({ ...prev, officialWhatsAppNumber: e.target.value }))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white font-bold"
                />
                <p className="text-[11px] text-slate-400 mt-1">Utilisé pour la redirection des paiements par carte bancaire.</p>
              </div>

              <div>
                <label className="font-bold text-amber-400 block mb-1">Email Officiel de Contact</label>
                <input
                  type="email"
                  value={settingsForm.officialEmail}
                  onChange={(e) => setSettingsForm(prev => ({ ...prev, officialEmail: e.target.value }))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white font-bold"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Consignes Paiement Orange Money</label>
                <textarea
                  rows={2}
                  value={settingsForm.orangeMoneyInstructions}
                  onChange={(e) => setSettingsForm(prev => ({ ...prev, orangeMoneyInstructions: e.target.value }))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Consignes Paiement MTN MoMo</label>
                <textarea
                  rows={2}
                  value={settingsForm.mtnMoMoInstructions}
                  onChange={(e) => setSettingsForm(prev => ({ ...prev, mtnMoMoInstructions: e.target.value }))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs px-6 py-3 rounded-xl shadow-md flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Enregistrer les Paramètres</span>
            </button>
          </form>
        )}

        {/* FULL SCHOOL & PHOTOS EDIT MODAL FOR ADMIN */}
        {editingSchool && (
          <div className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-700 w-full max-w-3xl max-h-[92vh] overflow-y-auto space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <h3 className="text-lg font-extrabold font-heading text-amber-400">
                  {isNewSchool ? 'Ajouter une Nouvelle École' : `Éditer "${editingSchool.name}"`}
                </h3>
                <button onClick={() => setEditingSchool(null)} className="text-slate-400 hover:text-white p-2">✕</button>
              </div>

              <form onSubmit={handleSaveSchoolForm} className="space-y-6 text-xs">
                
                {/* General Info */}
                <div className="space-y-3">
                  <h4 className="font-extrabold text-white uppercase text-[11px] tracking-wider">1. Informations Principales</h4>
                  <div>
                    <label className="font-bold text-slate-300 block mb-1">Nom de l'école</label>
                    <input
                      type="text"
                      value={editingSchool.name}
                      onChange={(e) => setEditingSchool({ ...editingSchool, name: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white font-bold"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="font-bold text-slate-300 block mb-1">Ville</label>
                      <input
                        type="text"
                        value={editingSchool.city}
                        onChange={(e) => setEditingSchool({ ...editingSchool, city: e.target.value as any })}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white font-semibold"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-300 block mb-1">Quartier</label>
                      <input
                        type="text"
                        value={editingSchool.neighborhood}
                        onChange={(e) => setEditingSchool({ ...editingSchool, neighborhood: e.target.value })}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
                      />
                    </div>
                  </div>
                </div>

                {/* IMAGES MANAGEMENT FOR ADMIN */}
                <div className="space-y-4 pt-4 border-t border-slate-800">
                  <div className="flex items-center gap-2">
                    <Camera className="w-4 h-4 text-amber-400" />
                    <h4 className="font-extrabold text-amber-400 uppercase text-[11px] tracking-wider">2. Gestion des Photos (Logo, Bannière & Galerie)</h4>
                  </div>

                  {/* Logo URL */}
                  <div>
                    <label className="font-bold text-slate-300 block mb-1">URL du Logo</label>
                    <div className="flex items-center gap-3">
                      <img src={editingSchool.logo} alt="Logo" className="w-12 h-12 rounded-xl object-cover border border-slate-700 bg-slate-950 shrink-0" />
                      <input
                        type="url"
                        value={editingSchool.logo}
                        onChange={(e) => setEditingSchool({ ...editingSchool, logo: e.target.value })}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
                      />
                    </div>
                  </div>

                  {/* Banner URL */}
                  <div>
                    <label className="font-bold text-slate-300 block mb-1">URL Photo de Couverture (Bannière)</label>
                    <div className="space-y-2">
                      <input
                        type="url"
                        value={editingSchool.bannerImage}
                        onChange={(e) => setEditingSchool({ ...editingSchool, bannerImage: e.target.value })}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
                      />
                      <div className="h-28 rounded-xl overflow-hidden border border-slate-700">
                        <img src={editingSchool.bannerImage} alt="Bannière" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  </div>

                  {/* Gallery Images List */}
                  <div>
                    <label className="font-bold text-slate-300 block mb-1">Galerie Photos du Campus ({editingSchool.galleryImages.length} images)</label>
                    
                    <div className="flex gap-2 mb-3">
                      <input
                        type="url"
                        value={newGalleryUrl}
                        onChange={(e) => setNewGalleryUrl(e.target.value)}
                        placeholder="Coller l'URL d'une nouvelle photo..."
                        className="flex-1 bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
                      />
                      <button
                        type="button"
                        onClick={handleAddGalleryImageToSchool}
                        className="bg-amber-500 text-slate-950 font-bold px-4 rounded-xl flex items-center gap-1 text-xs"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Ajouter photo</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                      {editingSchool.galleryImages.map((imgUrl, i) => (
                        <div key={i} className="relative group h-20 rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
                          <img src={imgUrl} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => handleRemoveGalleryImageFromSchool(i)}
                            className="absolute top-1 right-1 bg-rose-600 text-white p-1 rounded-full opacity-90 hover:opacity-100"
                            title="Supprimer photo"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Details & Pricing */}
                <div className="space-y-3 pt-4 border-t border-slate-800">
                  <h4 className="font-extrabold text-white uppercase text-[11px] tracking-wider">3. Prix & Description</h4>
                  <div>
                    <label className="font-bold text-slate-300 block mb-1">Prix de départ (€/semaine)</label>
                    <input
                      type="number"
                      value={editingSchool.startingPriceEur}
                      onChange={(e) => setEditingSchool({ ...editingSchool, startingPriceEur: Number(e.target.value) })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-300 block mb-1">Accréditation Officielle</label>
                    <input
                      type="text"
                      value={editingSchool.accreditation}
                      onChange={(e) => setEditingSchool({ ...editingSchool, accreditation: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-300 block mb-1">Description Complète</label>
                    <textarea
                      rows={3}
                      value={editingSchool.description}
                      onChange={(e) => setEditingSchool({ ...editingSchool, description: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-800">
                  <button type="button" onClick={() => setEditingSchool(null)} className="px-4 py-2 rounded-xl text-slate-400 text-xs">Annuler</button>
                  <button type="submit" className="bg-amber-500 text-slate-950 font-extrabold px-6 py-3 rounded-xl text-xs flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    <span>Enregistrer l'École avec les Photos</span>
                  </button>
                </div>
              </form>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
