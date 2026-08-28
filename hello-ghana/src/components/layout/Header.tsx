import React, { useState } from 'react';
import { Globe, User as UserIcon, Shield, Menu, X, GraduationCap, ChevronDown, LogOut, Check, Building2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { currentUser, activeTab, setActiveTab, logout, login } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: t('nav_home') },
    { id: 'schools', label: t('nav_schools') },
    { id: 'courses', label: 'Formations' },
    { id: 'how-it-works', label: t('nav_how_it_works') },
    { id: 'devenir-partenaire', label: 'Inscrire une École 🏫' },
    { id: 'about', label: t('nav_about') },
    { id: 'faq', label: t('nav_faq') },
    { id: 'contact', label: t('nav_contact') }
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Banner Notice */}
      <div className="bg-slate-900 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded text-[10px] tracking-wider uppercase">🇬🇭 GHANA 2026</span>
            <span className="hidden md:inline text-slate-300">Votre séjour linguistique certifié et accompagné en Afrique de l'Ouest</span>
          </div>

          <div className="flex items-center gap-4">
            {/* School Registration Top Link */}
            <button
              onClick={() => handleNavClick('devenir-partenaire')}
              className="hover:text-amber-400 flex items-center gap-1.5 transition-colors text-amber-300 font-semibold"
            >
              <Building2 className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Vous êtes une école ?</span>
              <span className="underline font-bold">Inscrire votre établissement</span>
            </button>

            <div className="h-3 w-px bg-slate-700 hidden sm:block" />

            {/* Admin Demo Button */}
            <button 
              onClick={() => login('admin@helloghana.com', 'admin')}
              className="hover:text-amber-400 flex items-center gap-1 transition-colors text-slate-300"
              title="Accéder au panneau d'administration"
            >
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>{currentUser?.role === 'admin' ? '✓ Mode Admin' : 'Accès Admin Demo'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="w-11 h-11 rounded-xl bg-slate-900 flex items-center justify-center text-amber-400 shadow-md group-hover:scale-105 transition-transform">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-extrabold tracking-tight text-slate-900 font-heading">HELLO</span>
              <span className="text-xl font-extrabold tracking-tight text-amber-500 font-heading">GHANA</span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium tracking-wide">Your English journey starts in Ghana</p>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                activeTab === link.id
                  ? 'bg-slate-100 text-slate-900 font-bold border-b-2 border-amber-500'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span>{language.toUpperCase()}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>
            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-xl border border-slate-100 py-1 z-50 animate-in fade-in">
                <button
                  onClick={() => { setLanguage('fr'); setLangDropdownOpen(false); }}
                  className="w-full flex items-center justify-between px-3 py-2 text-xs text-left hover:bg-slate-50 font-medium text-slate-700"
                >
                  <span>Français 🇫🇷</span>
                  {language === 'fr' && <Check className="w-3.5 h-3.5 text-amber-500" />}
                </button>
                <button
                  onClick={() => { setLanguage('en'); setLangDropdownOpen(false); }}
                  className="w-full flex items-center justify-between px-3 py-2 text-xs text-left hover:bg-slate-50 font-medium text-slate-700"
                >
                  <span>English 🇬🇧</span>
                  {language === 'en' && <Check className="w-3.5 h-3.5 text-amber-500" />}
                </button>
              </div>
            )}
          </div>

          {/* User Profile / Dashboard Menu */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1.5 pl-3 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <span className="text-xs font-semibold text-slate-800 hidden sm:inline">{currentUser.firstName}</span>
                <div className="w-7 h-7 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-xs">
                  {currentUser.firstName.charAt(0)}
                </div>
              </button>
              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 z-50 animate-in fade-in">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900">{currentUser.firstName} {currentUser.lastName}</p>
                    <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[10px] font-semibold uppercase">
                      {currentUser.role === 'admin' ? 'Administrateur' : 'Étudiant Client'}
                    </span>
                  </div>
                  
                  <div className="py-1">
                    <button
                      onClick={() => { setActiveTab('dashboard'); setUserDropdownOpen(false); }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
                    >
                      <UserIcon className="w-4 h-4 text-slate-500" />
                      <span>{t('nav_dashboard')}</span>
                    </button>
                    {currentUser.role === 'admin' && (
                      <button
                        onClick={() => { setActiveTab('admin'); setUserDropdownOpen(false); }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-amber-600 hover:bg-amber-50 rounded-lg"
                      >
                        <Shield className="w-4 h-4 text-amber-500" />
                        <span>{t('admin_title')}</span>
                      </button>
                    )}
                  </div>

                  <div className="border-t border-slate-100 pt-1">
                    <button
                      onClick={() => { logout(); setUserDropdownOpen(false); }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Déconnexion</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => setActiveTab('login')}
              className="text-xs font-semibold text-slate-700 hover:text-slate-900 px-3 py-2"
            >
              {t('nav_login')}
            </button>
          )}

          {/* Primary CTA */}
          <button
            onClick={() => handleNavClick('schools')}
            className="hidden sm:inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition-all hover:shadow-md"
          >
            <span>{t('cta_find_school')}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                activeTab === link.id ? 'bg-amber-50 text-amber-900 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <button
              onClick={() => handleNavClick('devenir-partenaire')}
              className="w-full bg-amber-500 text-slate-950 font-extrabold py-3 rounded-xl text-center text-sm shadow-md"
            >
              Inscrire votre école 🏫
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
