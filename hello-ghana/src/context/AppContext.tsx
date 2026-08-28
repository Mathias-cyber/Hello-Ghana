import React, { createContext, useContext, useState, useEffect } from 'react';
import type { School, Booking, User, SiteSettings, BookingStatus } from '../types';
import { initialSchools, initialBookings, initialSiteSettings, initialUsers } from '../data/mockData';

export interface SearchFilters {
  city: string;
  neighborhood: string;
  level: string;
  durationWeeks: number;
  maxBudgetEur: number;
  courseCategory: string;
  hasAccommodation: boolean;
  searchQuery: string;
}

interface AppContextType {
  // State
  schools: School[];
  bookings: Booking[];
  currentUser: User | null;
  siteSettings: SiteSettings;
  searchFilters: SearchFilters;
  
  // Navigation & Modals
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedSchool: School | null;
  setSelectedSchool: (school: School | null) => void;
  bookingCourseTarget: { school: School; courseId: string } | null;
  setBookingCourseTarget: (target: { school: School; courseId: string } | null) => void;
  viewingReceiptBooking: Booking | null;
  setViewingReceiptBooking: (booking: Booking | null) => void;
  emailPreviewModal: { open: boolean; type: 'welcome' | 'booking_request' | 'payment_confirmed' | 'receipt'; booking?: Booking; user?: User } | null;
  setEmailPreviewModal: (val: any) => void;

  // Actions
  setSearchFilters: React.Dispatch<React.SetStateAction<SearchFilters>>;
  resetFilters: () => void;
  login: (email: string, role?: 'client' | 'admin') => boolean;
  logout: () => void;
  registerUser: (userData: Partial<User>) => User;
  addBooking: (bookingData: Omit<Booking, 'id' | 'createdAt'>) => Booking;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  saveSchool: (school: School) => void;
  deleteSchool: (id: string) => void;
  updateSiteSettings: (settings: Partial<SiteSettings>) => void;
  toastNotification: { message: string; type: 'success' | 'info' | 'warning' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
}

const defaultSearchFilters: SearchFilters = {
  city: '',
  neighborhood: '',
  level: '',
  durationWeeks: 4,
  maxBudgetEur: 1000,
  courseCategory: '',
  hasAccommodation: false,
  searchQuery: ''
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Persistent Schools
  const [schools, setSchools] = useState<School[]>(() => {
    const saved = localStorage.getItem('hg_schools');
    return saved ? JSON.parse(saved) : initialSchools;
  });

  // Persistent Bookings
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('hg_bookings');
    return saved ? JSON.parse(saved) : initialBookings;
  });

  // Persistent Site Settings
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('hg_settings');
    return saved ? JSON.parse(saved) : initialSiteSettings;
  });

  // Active Auth User (default to client Amadou or saved)
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('hg_user');
    return saved ? JSON.parse(saved) : initialUsers[0];
  });

  // Navigation state
  const [activeTab, setActiveTab] = useState<string>('home');
  const [searchFilters, setSearchFilters] = useState<SearchFilters>(defaultSearchFilters);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [bookingCourseTarget, setBookingCourseTarget] = useState<{ school: School; courseId: string } | null>(null);
  const [viewingReceiptBooking, setViewingReceiptBooking] = useState<Booking | null>(null);
  const [emailPreviewModal, setEmailPreviewModal] = useState<any>(null);
  const [toastNotification, setToastNotification] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('hg_schools', JSON.stringify(schools));
  }, [schools]);

  useEffect(() => {
    localStorage.setItem('hg_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('hg_settings', JSON.stringify(siteSettings));
  }, [siteSettings]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('hg_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('hg_user');
    }
  }, [currentUser]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToastNotification({ message, type });
    setTimeout(() => {
      setToastNotification(null);
    }, 4500);
  };

  const resetFilters = () => {
    setSearchFilters(defaultSearchFilters);
  };

  const login = (email: string, role: 'client' | 'admin' = 'client'): boolean => {
    const found = initialUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentUser(found);
      showToast(`Ravi de vous revoir, ${found.firstName} !`);
      return true;
    }
    // Create quick session
    const newUser: User = {
      id: `usr-${Date.now()}`,
      firstName: email.split('@')[0],
      lastName: 'Utilisateur',
      email,
      phone: '+233 50 000 0000',
      country: 'France',
      role
    };
    setCurrentUser(newUser);
    showToast(`Connexion réussie en tant que ${newUser.firstName}`);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('Déconnexion effectuée');
    setActiveTab('home');
  };

  const registerUser = (userData: Partial<User>): User => {
    const newUser: User = {
      id: `usr-${Date.now()}`,
      firstName: userData.firstName || 'Étudiant',
      lastName: userData.lastName || 'Hello Ghana',
      email: userData.email || '',
      phone: userData.phone || '',
      country: userData.country || 'Sénégal',
      role: 'client'
    };
    setCurrentUser(newUser);
    // Trigger welcome email preview
    setEmailPreviewModal({ open: true, type: 'welcome', user: newUser });
    showToast('Compte créé avec succès ! Bienvenue sur Hello Ghana.');
    return newUser;
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'createdAt'>): Booking => {
    const randomRefNum = Math.floor(1000 + Math.random() * 9000);
    const newBooking: Booking = {
      ...bookingData,
      id: `HG-2026-${randomRefNum}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setBookings(prev => [newBooking, ...prev]);
    showToast(`Réservation ${newBooking.id} enregistrée !`);
    return newBooking;
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, paymentStatus: status } : b));
    showToast(`Statut de la réservation ${id} mis à jour : ${status}`);
  };

  const saveSchool = (school: School) => {
    setSchools(prev => {
      const exists = prev.some(s => s.id === school.id);
      if (exists) {
        return prev.map(s => s.id === school.id ? school : s);
      }
      return [school, ...prev];
    });
    showToast(`École "${school.name}" sauvegardée avec succès !`);
  };

  const deleteSchool = (id: string) => {
    setSchools(prev => prev.filter(s => s.id !== id));
    showToast(`École supprimée avec succès`);
  };

  const updateSiteSettings = (settings: Partial<SiteSettings>) => {
    setSiteSettings(prev => ({ ...prev, ...settings }));
    showToast('Paramètres généraux du site mis à jour');
  };

  return (
    <AppContext.Provider
      value={{
        schools,
        bookings,
        currentUser,
        siteSettings,
        searchFilters,
        setSearchFilters,
        resetFilters,
        activeTab,
        setActiveTab,
        selectedSchool,
        setSelectedSchool,
        bookingCourseTarget,
        setBookingCourseTarget,
        viewingReceiptBooking,
        setViewingReceiptBooking,
        emailPreviewModal,
        setEmailPreviewModal,
        login,
        logout,
        registerUser,
        addBooking,
        updateBookingStatus,
        saveSchool,
        deleteSchool,
        updateSiteSettings,
        toastNotification,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
