import React from 'react';
import { TrendingUp, ArrowUpRight, BarChart3 } from 'lucide-react';
import { INDUSTRY_PULSE_DATA } from '../../data/industryPulse';

interface IndustryPulsePreviewProps {
  onExploreIndustryPulse: () => void;
}

export const IndustryPulsePreview: React.FC<IndustryPulsePreviewProps> = ({ onExploreIndustryPulse }) => {
  const metrics = INDUSTRY_PULSE_DATA.slice(0, 3);

  return (
    <section className="py-20 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
              Market Telemetry
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-3">
              Industry Pulse — Live Hiring Signal
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xl">
              Quarterly-refreshed demand data across industries so you know exactly where to focus.
            </p>
          </div>
          <button
            onClick={onExploreIndustryPulse}
            className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:gap-2.5 transition-all shrink-0"
          >
            View Full Industry Pulse <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {metrics.map((m) => (
            <div key={m.id} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wide text-slate-400">{m.industry}</span>
                <TrendingUp className={`w-4 h-4 ${m.trend === 'up' ? 'text-emerald-600' : 'text-rose-500'}`} />
              </div>
              <div className="text-xl font-black text-slate-900 dark:text-white mt-2">{m.value}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{m.metricLabel}</div>
              <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">{m.insight}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 mt-6 text-[11px] text-slate-400">
          <BarChart3 className="w-3.5 h-3.5" />
          Data refreshed quarterly from verified enterprise partner submissions.
        </div>
      </div>
    </section>
  );
};
