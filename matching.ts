import { Opportunity, StudentProfile, UserSkill, CareerPath } from '../types';

export interface OpportunityMatchResult {
  overallScore: number;
  skillsScore: number;
  educationScore: number;
  experienceScore: number;
  locationScore: number;
  eligibilityScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  matchReasons: string[];
}

function normalize(name: string): string {
  return name.trim().toLowerCase();
}

export function calculateOpportunityMatch(
  opportunity: Opportunity,
  profile: StudentProfile,
  skills: UserSkill[]
): OpportunityMatchResult {
  const required = opportunity.requiredSkills || [];
  const studentSkillNames = new Set(skills.map((s) => normalize(s.name)));
  const verifiedSkillNames = new Set(skills.filter((s) => s.verified).map((s) => normalize(s.name)));

  const matchedSkills = required.filter((r) => studentSkillNames.has(normalize(r)));
  const missingSkills = required.filter((r) => !studentSkillNames.has(normalize(r)));

  const skillsScore = required.length
    ? Math.round(
        (matchedSkills.reduce((acc, r) => acc + (verifiedSkillNames.has(normalize(r)) ? 1 : 0.6), 0) /
          required.length) *
          100
      )
    : 70;

  const eligibleDegrees = opportunity.eligibleDegrees;
  const educationScore = !eligibleDegrees || eligibleDegrees.includes(profile.degreeLevel) ? 90 : 45;

  const evidenceCount = skills.reduce((acc, s) => acc + (s.evidence?.length || 0), 0);
  const experienceScore = Math.min(100, 40 + evidenceCount * 12);

  const locationScore = opportunity.workMode === profile.workPreference ? 100 : opportunity.workMode === 'Hybrid' ? 80 : 60;

  const meetsCgpa = !opportunity.minCgpa || profile.cgpa >= opportunity.minCgpa;
  const deadlinePassed = opportunity.deadline ? new Date(opportunity.deadline) < new Date() : false;
  const eligibilityScore = meetsCgpa && !deadlinePassed ? 100 : meetsCgpa ? 60 : 30;

  const overallScore = Math.round(
    skillsScore * 0.4 + educationScore * 0.2 + experienceScore * 0.2 + locationScore * 0.1 + eligibilityScore * 0.1
  );

  const matchReasons: string[] = [];
  if (matchedSkills.length > 0) {
    matchReasons.push(
      `Strong alignment on ${matchedSkills.length} of ${required.length} required competencies, including ${matchedSkills
        .slice(0, 2)
        .join(' and ')}.`
    );
  } else {
    matchReasons.push('Limited overlap with required competencies — consider building evidence in these skill areas.');
  }

  return {
    overallScore,
    skillsScore,
    educationScore,
    experienceScore,
    locationScore,
    eligibilityScore,
    matchedSkills,
    missingSkills,
    matchReasons,
  };
}

export interface PlacementReadinessResult {
  overallScore: number;
  technicalReadiness: number;
  evidenceStrength: number;
  profileCompleteness: number;
  strengths: string[];
  improvementAreas: string[];
}

export function calculatePlacementReadiness(profile: StudentProfile, skills: UserSkill[]): PlacementReadinessResult {
  const technicalReadiness = skills.length
    ? Math.round(skills.reduce((acc, s) => acc + s.proficiencyScore, 0) / skills.length)
    : 0;

  const verifiedCount = skills.filter((s) => s.verified).length;
  const evidenceStrength = skills.length ? Math.round((verifiedCount / skills.length) * 100) : 0;

  const profileCompleteness = profile.profileCompletionPercentage ?? 70;

  const overallScore = Math.round(technicalReadiness * 0.45 + evidenceStrength * 0.3 + profileCompleteness * 0.25);

  const strengths: string[] = [];
  const improvementAreas: string[] = [];

  const topSkills = [...skills].sort((a, b) => b.proficiencyScore - a.proficiencyScore).slice(0, 2);
  topSkills.forEach((s) => strengths.push(`Strong command of ${s.name} (${s.proficiencyScore}/100 proficiency).`));
  if (verifiedCount > 0) {
    strengths.push(`${verifiedCount} verified skill${verifiedCount > 1 ? 's' : ''} backed by concrete evidence.`);
  }

  const weakSkills = [...skills].sort((a, b) => a.proficiencyScore - b.proficiencyScore).slice(0, 2);
  weakSkills.forEach((s) => improvementAreas.push(`Add project or certification evidence for ${s.name} to raise its score.`));
  if (profileCompleteness < 90) {
    improvementAreas.push('Complete remaining profile fields to improve recruiter visibility.');
  }

  return {
    overallScore,
    technicalReadiness,
    evidenceStrength,
    profileCompleteness,
    strengths: strengths.length ? strengths : ['Keep adding skills and evidence to build your readiness profile.'],
    improvementAreas: improvementAreas.length ? improvementAreas : ['Great progress — keep your profile up to date.'],
  };
}

export interface CareerFitResult {
  fitScore: number;
  matchingCoreSkills: string[];
  whyItMatches: string[];
  whatToImprove: string[];
}

export function calculateCareerFit(career: CareerPath, skills: UserSkill[]): CareerFitResult {
  const studentSkillNames = new Set(skills.map((s) => normalize(s.name)));
  const required = career.requiredCoreSkills || [];

  const matchingCoreSkills = required.filter((r) => studentSkillNames.has(normalize(r)));
  const missing = required.filter((r) => !studentSkillNames.has(normalize(r)));

  const fitScore = required.length ? Math.round((matchingCoreSkills.length / required.length) * 100) : 50;

  const whyItMatches = matchingCoreSkills.length
    ? [
        `You already demonstrate ${matchingCoreSkills.length} of ${required.length} core skills for ${career.title}, including ${matchingCoreSkills
          .slice(0, 3)
          .join(', ')}.`,
      ]
    : [`${career.title} is an emerging area for you — building foundational skills here will open new pathways.`];

  const whatToImprove = missing.length
    ? missing.slice(0, 3).map((m) => `Build proficiency in ${m} through a project or certification.`)
    : ['You meet all core skill requirements — focus on deepening expertise and building a portfolio.'];

  return { fitScore, matchingCoreSkills, whyItMatches, whatToImprove };
}
