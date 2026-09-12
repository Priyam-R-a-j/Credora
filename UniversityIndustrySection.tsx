import React from 'react';
import { GraduationCap, Building2, Handshake, ArrowRight } from 'lucide-react';

interface UniversityIndustrySectionProps {
  onNavigateToCollaborations: () => void;
  onNavigateToUniversity: () => void;
  onNavigateToRecruiter: () => void;
}

export const UniversityIndustrySection: React.FC<UniversityIndustrySectionProps> = ({
  onNavigateToCollaborations,
  onNavigateToUniversity,
  onNavigateToRecruiter,
}) => {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
            Tri-Party Ecosystem
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-3">
            Students, Universities, and Industry — Working as One
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Credora connects academic institutions and employers directly, turning capstone projects into
            verified pipelines to real opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <button
            onClick={onNavigateToCollaborations}
            className="text-left p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition group"
          >
            <Handshake className="w-8 h-8 text-indigo-600 mb-3" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Sponsored Capstones</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
              Work on real industry-sponsored projects mentored by engineers at partner companies.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 mt-3 group-hover:gap-2 transition-all">
              Explore Collaborations <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            onClick={onNavigateToUniversity}
            className="text-left p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition group"
          >
            <GraduationCap className="w-8 h-8 text-emerald-600 mb-3" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Institutional Command Center</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
              University admins track placement outcomes, approve capstones, and manage verified cohorts.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 mt-3 group-hover:gap-2 transition-all">
              University Dashboard <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            onClick={onNavigateToRecruiter}
            className="text-left p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition group"
          >
            <Building2 className="w-8 h-8 text-amber-600 mb-3" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recruiter Talent Portal</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
              Post campus drives and discover pre-verified candidates matched on real evidence, not resumes.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 mt-3 group-hover:gap-2 transition-all">
              Recruiter Portal <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
