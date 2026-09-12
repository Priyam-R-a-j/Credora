export interface IndustryPulseMetric {
  id: string;
  industry: string;
  metricLabel: string;
  value: string;
  trend: 'up' | 'down' | 'flat';
  trendPercent: number;
  updatedAt: string;
  insight: string;
}

export const INDUSTRY_PULSE_DATA: IndustryPulseMetric[] = [
  {
    id: 'pulse-1',
    industry: 'Technology',
    metricLabel: 'Entry-Level Hiring Demand',
    value: '+18%',
    trend: 'up',
    trendPercent: 18,
    updatedAt: '2026-Q1',
    insight: 'Cloud infrastructure and AI/ML roles are driving the largest share of new campus hiring this quarter.',
  },
  {
    id: 'pulse-2',
    industry: 'Finance',
    metricLabel: 'Quant & FinTech Openings',
    value: '+9%',
    trend: 'up',
    trendPercent: 9,
    updatedAt: '2026-Q1',
    insight: 'Investment banks are expanding quant-technology hiring as trading systems modernize.',
  },
  {
    id: 'pulse-3',
    industry: 'Consulting',
    metricLabel: 'Analyst Program Intake',
    value: '-4%',
    trend: 'down',
    trendPercent: 4,
    updatedAt: '2026-Q1',
    insight: 'Consulting firms are moderating analyst intake while prioritizing technical/analytics specialists.',
  },
  {
    id: 'pulse-4',
    industry: 'Technology',
    metricLabel: 'Average Starting Stipend (Internship)',
    value: '₹95,000/mo',
    trend: 'up',
    trendPercent: 6,
    updatedAt: '2026-Q1',
    insight: 'Internship stipends at top-tier technology firms rose 6% quarter-over-quarter.',
  },
];
