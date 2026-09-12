import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  Menu, 
  X, 
  ChevronDown, 
  User as UserIcon, 
  LogOut, 
  Settings, 
  Bell, 
  HelpCircle, 
  Compass, 
  ShieldCheck,
  Briefcase,
  Layers,
  Sparkles,
  Building2,
  GraduationCap,
  Sun,
  Moon
} from 'lucide-react';
import { Logo } from './Logo';
import { UserRole } from '../../types';
import { 
  HOME_VIEW, 
  VIEWS, 
  getRoleDashboardView, 
  getRoleDashboardName 
} from '../../constants/routes';

interface PublicNavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  isAuthenticated: boolean;
  currentUser?: {
    fullName: string;
    institution: string;
    role: UserRole;
  };
  onOpenLogin: () => void;
  onOpenRegister: () => void;
  onLogout: () => void;
  onOpenNotifications?: () => void;
  onAccessVerifiedSkills?: () => void;
  onAccessSkills?: () => void;
  onAccessCareers?: () => void;
  onAccessOpportunities?: () => void;
  onAccessUniversities?: () => void;
  onAccessCompanies?: () => void;
  theme?: 'light' | 'dark';
  toggleTheme?: () => void;
}

export const PublicNavbar: React.FC<PublicNavbarProps> = ({
  currentView,
  onNavigate,
  isAuthenticated,
  currentUser,
  onOpenLogin,
  onOpenRegister,
  onLogout,
  onOpenNotifications,
  onAccessVerifiedSkills,
  onAccessSkills,
  onAccessCareers,
  onAccessOpportunities,
  onAccessUniversities,
  onAccessCompanies,
  theme = 'light',
  toggleTheme
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNav = (view: string, authAction?: () => void) => {
    if (!isAuthenticated) {
      onOpenLogin();
      return;
    }
    if (authAction) {
      authAction();
    } else {
      onNavigate(view);
    }
  };

  const handleMobileNav = (view: string, authAction?: () => void) => {
    setMobileMenuOpen(false);
    if (!isAuthenticated) {
      onOpenLogin();
      return;
    }
    if (authAction) {
      authAction();
    } else {
      onNavigate(view);
    }
  };

  const roleDashboardView = currentUser ? getRoleDashboardView(currentUser.role) : 'dashboard';
  const roleDashboardLabel = currentUser ? getRoleDashboardName(currentUser.role) : 'Dashboard';

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 motion-reduce:transition-none ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs' 
          : 'bg-white/80 md:bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Brand Logo & Wordmark - strictly returns to Home */}
          <button
            type="button"
            onClick={() => {
              if (currentView !== HOME_VIEW) {
                onNavigate(HOME_VIEW);
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-2 group cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-lg shrink-0"
            title="Credora — Return to Homepage"
          >
            <Logo size="md" />
          </button>

          {/* Center / Right Primary Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {/* 1. Verified Skills — Direct Navigation Option */}
            <button
              type="button"
              onClick={() => handleNav(VIEWS.VERIFIED_SKILLS, onAccessVerifiedSkills)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                currentView === VIEWS.VERIFIED_SKILLS
                  ? 'text-indigo-600 bg-indigo-50 font-bold'
                  : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/80'
              }`}
            >
              Verified Skills
            </button>

            {/* 2. Skill Map — Direct Navigation Option */}
            <button
              type="button"
              onClick={() => handleNav(VIEWS.SKILLMAP, onAccessSkills)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                currentView === VIEWS.SKILLMAP
                  ? 'text-indigo-600 bg-indigo-50 font-bold'
                  : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/80'
              }`}
            >
              Skill Map
            </button>

            <button
              type="button"
              onClick={() => handleNav(VIEWS.CAREERCOMPASS, onAccessCareers)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100/80 transition cursor-pointer"
            >
              Careers
            </button>

            <button
              type="button"
              onClick={() => handleNav(VIEWS.OPPORTUNITIES, onAccessOpportunities)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100/80 transition cursor-pointer"
            >
              Opportunities
            </button>

            <button
              type="button"
              onClick={() => handleNav(VIEWS.UNIVERSITY_DASHBOARD, onAccessUniversities)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100/80 transition cursor-pointer"
            >
              For Universities
            </button>

            <button
              type="button"
              onClick={() => handleNav(VIEWS.RECRUITER_DASHBOARD, onAccessCompanies)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100/80 transition cursor-pointer"
            >
              For Companies
            </button>

            <button
              type="button"
              onClick={() => handleNav(VIEWS.HELP)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100/80 transition cursor-pointer"
            >
              Help
            </button>
          </nav>

          {/* Right-Side Actions: Authentication-Aware */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Sun/Moon Theme Toggle */}
            {toggleTheme && (
              <button 
                type="button"
                onClick={toggleTheme}
                className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition cursor-pointer"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-600" />
                )}
              </button>
            )}

            {!isAuthenticated ? (
              <>
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="text-xs font-bold text-slate-700 hover:text-slate-950 px-3.5 py-2 rounded-xl transition cursor-pointer"
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                {/* Role Dashboard Action Button */}
                <button
                  type="button"
                  onClick={() => onNavigate(roleDashboardView)}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                  title={`Go to ${roleDashboardLabel}`}
                >
                  <Compass className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Dashboard</span>
                </button>

                {/* Compact User / Profile Control */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center gap-1.5 pl-2 pr-2.5 py-1.5 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 rounded-xl transition cursor-pointer text-left"
                    aria-label="User profile and navigation menu"
                  >
                    <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                      {currentUser?.fullName ? currentUser.fullName[0] : 'U'}
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                  </button>

                  {profileDropdownOpen && (
                    <div 
                      className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                      onMouseLeave={() => setProfileDropdownOpen(false)}
                    >
                      <div className="p-2 border-b border-slate-100">
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {currentUser?.fullName || 'User'}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">
                          {currentUser?.institution || 'Credora'}
                        </p>
                        <span className="inline-block mt-1 text-[10px] font-semibold uppercase tracking-wider bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                          {currentUser?.role ? currentUser.role.replace('_', ' ') : 'Student'}
                        </span>
                      </div>

                      <div className="py-1 space-y-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            onNavigate(roleDashboardView);
                          }}
                          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 text-left cursor-pointer"
                        >
                          <Compass className="w-3.5 h-3.5 text-indigo-600" />
                          <span>{roleDashboardLabel}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            onNavigate('verified_skills');
                          }}
                          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 text-left cursor-pointer"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Verified Skills Hub</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            onNavigate('help');
                          }}
                          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 text-left cursor-pointer"
                        >
                          <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                          <span>Help Center</span>
                        </button>
                      </div>

                      <div className="pt-1 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            onLogout();
                          }}
                          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 text-left cursor-pointer"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Log Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Mobile Menu Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white/98 backdrop-blur-xl px-4 py-4 space-y-3 shadow-xl max-h-[85vh] overflow-y-auto animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate(HOME_VIEW);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-indigo-600 bg-indigo-50 rounded-xl"
            >
              <span>Home</span>
            </button>
            {/* Mobile Verified Skills & Skill Map Navigation Options */}
            <button
              type="button"
              onClick={() => handleMobileNav(VIEWS.VERIFIED_SKILLS, onAccessVerifiedSkills)}
              className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-xl text-left cursor-pointer transition ${
                currentView === VIEWS.VERIFIED_SKILLS
                  ? 'bg-emerald-50 text-emerald-700 font-bold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Verified Skills</span>
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav(VIEWS.SKILLMAP, onAccessSkills)}
              className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-xl text-left cursor-pointer transition ${
                currentView === VIEWS.SKILLMAP
                  ? 'bg-indigo-50 text-indigo-700 font-bold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-indigo-600" />
              <span>Skill Map</span>
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav(VIEWS.CAREERCOMPASS, onAccessCareers)}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-xl cursor-pointer"
            >
              <span>Careers</span>
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav(VIEWS.OPPORTUNITIES, onAccessOpportunities)}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-xl cursor-pointer"
            >
              <span>Opportunities</span>
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav(VIEWS.UNIVERSITY_DASHBOARD, onAccessUniversities)}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-xl cursor-pointer"
            >
              <span>For Universities</span>
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav(VIEWS.RECRUITER_DASHBOARD, onAccessCompanies)}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-xl cursor-pointer"
            >
              <span>For Companies</span>
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav(VIEWS.HELP)}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-xl cursor-pointer"
            >
              <span>Help Center</span>
            </button>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {!isAuthenticated ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenLogin();
                  }}
                  className="w-full py-2.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl text-center"
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenRegister();
                  }}
                  className="w-full py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl text-center shadow-xs"
                >
                  Get Started
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate(roleDashboardView);
                  }}
                  className="w-full py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl text-center"
                >
                  Go to {roleDashboardLabel}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl text-center"
                >
                  Log Out
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
