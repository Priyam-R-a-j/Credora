import React from 'react';
import { PublicNavbar } from './PublicNavbar';
import { HeroSection } from './HeroSection';
import { ProductJourney } from './ProductJourney';
import { SkillIntelligence } from './SkillIntelligence';
import { CareerDiscovery } from './CareerDiscovery';
import { OpportunityMatching } from './OpportunityMatching';
import { CareerReadiness } from './CareerReadiness';
import { EcosystemSection } from './EcosystemSection';
import { UniversityIndustrySection } from './UniversityIndustrySection';
import { IndustryPulsePreview } from './IndustryPulsePreview';
import { SecuritySection } from './SecuritySection';
import { FAQSection } from './FAQSection';
import { FinalCTA } from './FinalCTA';
import { PublicFooter } from './PublicFooter';
import { UserRole, Company } from '../../types';
import { VIEWS, HOME_VIEW } from '../../constants/routes';

interface HomePageProps {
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
  companies: Company[];
  onAccessVerifiedSkills?: () => void;
  onAccessSkills?: () => void;
  onAccessCareers?: () => void;
  onAccessOpportunities?: () => void;
  onAccessUniversities?: () => void;
  onAccessCompanies?: () => void;
  theme?: 'light' | 'dark';
  toggleTheme?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  currentView,
  onNavigate,
  isAuthenticated,
  currentUser,
  onOpenLogin,
  onOpenRegister,
  onLogout,
  companies,
  onAccessVerifiedSkills,
  onAccessSkills,
  onAccessCareers,
  onAccessOpportunities,
  onAccessUniversities,
  onAccessCompanies,
  theme = 'light',
  toggleTheme
}) => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-indigo-600 selection:text-white flex flex-col font-sans transition-colors duration-200">
      {/* Global Public Sticky Navbar with Return to Home & Auth Awareness */}
      <PublicNavbar
        currentView={currentView}
        onNavigate={onNavigate}
        isAuthenticated={isAuthenticated}
        currentUser={currentUser}
        onOpenLogin={onOpenLogin}
        onOpenRegister={onOpenRegister}
        onLogout={onLogout}
        onAccessVerifiedSkills={onAccessVerifiedSkills}
        onAccessSkills={onAccessSkills}
        onAccessCareers={onAccessCareers}
        onAccessOpportunities={onAccessOpportunities}
        onAccessUniversities={onAccessUniversities}
        onAccessCompanies={onAccessCompanies}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="flex-1">
        {/* 1. Startup-Grade Hero Section with Live Career Trajectory Simulation */}
        <HeroSection
          onGetStarted={isAuthenticated ? () => onNavigate(VIEWS.DASHBOARD) : onOpenRegister}
          onExploreOpportunities={isAuthenticated ? (onAccessOpportunities || (() => onNavigate(VIEWS.OPPORTUNITIES))) : onOpenLogin}
          onSeeHowItWorks={() => {
            const el = document.getElementById('product-journey');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onNavigateToVerifiedSkills={isAuthenticated ? (onAccessVerifiedSkills || (() => onNavigate(VIEWS.VERIFIED_SKILLS))) : onOpenLogin}
        />

        {/* 2. 6-Stage Product Journey: Understand -> Map -> Identify -> Build -> Discover -> Prepare */}
        <ProductJourney onNavigateToView={isAuthenticated ? onNavigate : () => onOpenLogin()} />

        {/* 3. Skill Intelligence & Evidence-Based Profile Showcase */}
        <SkillIntelligence
          onExploreSkillMapping={isAuthenticated ? (onAccessSkills || (() => onNavigate(VIEWS.SKILLMAP))) : onOpenLogin}
          onExploreVerifiedSkills={isAuthenticated ? (onAccessVerifiedSkills || (() => onNavigate(VIEWS.VERIFIED_SKILLS))) : onOpenLogin}
        />

        {/* 4. Career Discovery & Degree Starting Point Demo */}
        <CareerDiscovery onExploreCareers={isAuthenticated ? (onAccessCareers || (() => onNavigate(VIEWS.CAREERCOMPASS))) : onOpenLogin} />

        {/* 5. Opportunity Matching 5-Pillar Engine */}
        <OpportunityMatching onExploreOpportunities={isAuthenticated ? (onAccessOpportunities || (() => onNavigate(VIEWS.OPPORTUNITIES))) : onOpenLogin} />

        {/* 6. Career Readiness Command Center (72% Index) */}
        <CareerReadiness onGoToDashboard={isAuthenticated ? () => onNavigate(VIEWS.DASHBOARD) : onOpenLogin} />

        {/* 7. Ecosystem Network (Students -> Skills -> Projects -> Universities -> Companies -> Opportunities) */}
        <EcosystemSection
          companies={companies}
          onNavigateToCompanies={isAuthenticated ? () => onNavigate(VIEWS.COMPANIES) : onOpenLogin}
          onNavigateToOpportunities={isAuthenticated ? (onAccessOpportunities || (() => onNavigate(VIEWS.OPPORTUNITIES))) : onOpenLogin}
        />

        {/* 8. Tri-Party University-Industry Ecosystem */}
        <UniversityIndustrySection
          onNavigateToCollaborations={isAuthenticated ? () => onNavigate(VIEWS.COLLABORATIONS) : onOpenLogin}
          onNavigateToUniversity={isAuthenticated ? (onAccessUniversities || (() => onNavigate(VIEWS.UNIVERSITY_DASHBOARD))) : onOpenLogin}
          onNavigateToRecruiter={isAuthenticated ? (onAccessCompanies || (() => onNavigate(VIEWS.RECRUITER_DASHBOARD))) : onOpenLogin}
        />

        {/* 9. Industry Pulse Market Telemetry Preview */}
        <IndustryPulsePreview onExploreIndustryPulse={isAuthenticated ? () => onNavigate(VIEWS.INDUSTRY_PULSE) : onOpenLogin} />

        {/* 10. Privacy, Governance & Security */}
        <SecuritySection />

        {/* 11. FAQ Accordion (10 required items) */}
        <FAQSection />

        {/* 12. High-Conversion Final Call-to-Action */}
        <FinalCTA
          onGetStarted={isAuthenticated ? () => onNavigate(VIEWS.DASHBOARD) : onOpenRegister}
          onExploreOpportunities={isAuthenticated ? (onAccessOpportunities || (() => onNavigate(VIEWS.OPPORTUNITIES))) : onOpenLogin}
        />
      </main>

      {/* 13. Comprehensive Enterprise Public Footer with Return to Top */}
      <PublicFooter 
        onNavigate={isAuthenticated ? onNavigate : (view) => {
          if (view === HOME_VIEW) {
            onNavigate(HOME_VIEW);
          } else {
            onOpenLogin();
          }
        }} 
      />
    </div>
  );
};
